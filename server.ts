import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebaseConfigPath = path.resolve(__dirname, 'firebase-applet-config.json');
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8')) as {
  projectId?: string;
};

if (!firebaseConfig.projectId || firebaseConfig.projectId === 'remixed-project-id') {
  throw new Error('Firebase projectId is not configured in firebase-applet-config.json.');
}

const firebaseAdminApp = getApps().length
  ? getApp()
  : initializeApp({ projectId: firebaseConfig.projectId });
const adminAuth = getAuth(firebaseAdminApp);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '1mb' }));

async function requireAuthenticatedUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required. Please sign in first.' });
    return;
  }

  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken) {
    res.status(401).json({ error: 'Authentication required. Please sign in first.' });
    return;
  }

  try {
    await adminAuth.verifyIdToken(idToken);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired session. Please sign in again.' });
  }
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'salesforce-academy' });
});

app.post('/api/ai/tutor', requireAuthenticatedUser, async (req: Request, res: Response) => {
  try {
    const {
      mode = 'chat',
      prompt = '',
      code = '',
      topic = '',
      language = 'english',
      history = [],
    } = req.body ?? {};

    if (!prompt && !code && !topic) {
      res.status(400).json({ error: 'Please provide a question, code snippet, or topic.' });
      return;
    }

    const ai = getGeminiClient();
    const isHinglish = language === 'hinglish';

    const languageDirective = isHinglish
      ? 'Respond in clear, natural Hinglish (a friendly mix of simple Hindi written in Latin/Roman script and English technical Salesforce terms like SOQL, Trigger, Governor Limit, Record-Triggered Flow). Keep technical terms accurate in English.'
      : 'Respond in clear, simple, beginner-to-architect friendly English with structured headings, bullet points, and accurate Salesforce terminology.';

    const modeInstructions: Record<string, string> = {
      explain_concept:
        'Explain the requested Salesforce concept clearly with: 1) Core Definition, 2) How it works under the hood, 3) A real-world CRM business example, and 4) Common exam/interview pitfalls.',
      explain_apex:
        'Explain the provided Apex code strictly line by line or block by block. Point out governor limit behavior, bulkification, null safety, and best practices.',
      explain_soql:
        'Break down the provided SOQL/SOSL query clause by clause (SELECT, FROM, WHERE, RELATIONSHIP, WITH SECURITY_ENFORCED, LIMIT), explain selectivity/indexing, and show what records it returns.',
      debug_apex:
        'Analyze the provided Apex/LWC code for bugs, governor limit violations (SOQL/DML in loops), null pointer risks, bulkification flaws, or security issues (missing sharing/FLS checks). Provide the corrected code.',
      hint:
        'Provide a helpful step-by-step hint for the student WITHOUT giving away the entire final solution immediately. Guide their thinking.',
      explain_flow:
        'Explain how to design and configure this in Salesforce Flow Builder (Flow type, Start element criteria, Fast Field Updates vs Actions & Related Records, Get/Update Records, Fault paths).',
      interview_prep:
        'Act as a senior Salesforce Technical Architect interviewer. Provide 5 targeted interview questions on the topic along with concise, high-scoring model answers and follow-up traps.',
      study_roadmap:
        'Build a realistic, week-by-week Salesforce study roadmap tailored to the user goal, including hands-on lab milestones, Trailhead/certification exam weights, and daily practice targets.',
      chat:
        'Answer the Salesforce question accurately, concisely, and practically as an expert Salesforce Architect and Mentor.',
    };

    const systemInstruction = `You are the AI Salesforce Tutor inside Salesforce Academy.
${languageDirective}
Task specialization: ${modeInstructions[String(mode)] || modeInstructions.chat}
Never claim to have direct access to the student's live production Salesforce org. Always give accurate Salesforce API, Apex, Flow, LWC, and Admin guidance.`;

    const recentContext = Array.isArray(history)
      ? history
          .slice(-6)
          .map((m: { role?: string; content?: string }) => `${m.role === 'assistant' ? 'Tutor' : 'Student'}: ${String(m.content || '').slice(0, 800)}`)
          .join('\n')
      : '';

    const fullPrompt = [
      topic ? `Topic: ${String(topic).slice(0, 300)}` : '',
      recentContext ? `Recent conversation:\n${recentContext}` : '',
      prompt ? `Student Request: ${String(prompt).slice(0, 4000)}` : '',
      code ? `Code / Configuration:\n\`\`\`\n${String(code).slice(0, 8000)}\n\`\`\`` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: fullPrompt,
      config: {
        systemInstruction,
      },
    });

    const text = response.text;
    if (!text) {
      res.status(502).json({ error: 'Empty response received from Gemini AI.' });
      return;
    }

    res.json({ answer: text, mode, language });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate AI tutor response.';
    console.error('AI Tutor Error:', message);
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/generate-questions', requireAuthenticatedUser, async (req: Request, res: Response) => {
  try {
    const {
      topic = 'Apex Triggers',
      track = 'Salesforce Developer',
      difficulty = 'intermediate',
      count = 5,
      language = 'english',
    } = req.body ?? {};

    const safeCount = Math.min(Math.max(Number(count) || 5, 1), 15);
    const ai = getGeminiClient();

    const prompt = `Generate ${safeCount} unique, exam-accurate Salesforce ${difficulty}-level practice MCQs on "${String(topic).slice(0, 140)}" (${String(track).slice(0, 80)}).
${language === 'hinglish' ? 'Write explanations in clear Hinglish while keeping Salesforce technical terms and options in accurate English.' : 'Write questions, options, and explanations in clear, accurate English.'}
Include realistic scenario-based, debugging, or concept-check questions with 4 distinct options, the 0-based index of the single best option, and a thorough explanation.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: 'You are a certified Salesforce Platform Developer & Administrator exam author. Never repeat questions and ensure every correctIndex matches the accurate Salesforce behavior.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              prompt: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              questionType: { type: Type.STRING },
              topic: { type: Type.STRING },
            },
            required: ['prompt', 'options', 'correctIndex', 'explanation', 'questionType', 'topic'],
          },
        },
      },
    });

    const jsonStr = (response.text ?? '[]').trim();
    const parsed = JSON.parse(jsonStr);
    res.json({ questions: Array.isArray(parsed) ? parsed : [] });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate practice questions.';
    console.error('AI Question Gen Error:', message);
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Salesforce Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
