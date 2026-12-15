import React, { useEffect, useState } from 'react';
import {
  Bot,
  Bug,
  Code2,
  Compass,
  GitBranch,
  HelpCircle,
  ListPlus,
  MessageSquare,
  Send,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { auth } from '../lib/firebase';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface AiTutorViewProps {
  initialRequest: {
    prompt: string;
    code: string;
    mode: string;
    language?: 'english' | 'hinglish';
    nonce: number;
  } | null;
}

const AI_MODES = [
  { id: 'explain_concept', label: 'Explain Concept', icon: HelpCircle },
  { id: 'explain_apex', label: 'Explain Apex', icon: Code2 },
  { id: 'explain_soql', label: 'Explain SOQL', icon: MessageSquare },
  { id: 'debug_apex', label: 'Debug Code', icon: Bug },
  { id: 'explain_flow', label: 'Flow Builder', icon: GitBranch },
  { id: 'interview_prep', label: 'Interview Prep', icon: UserCheck },
  { id: 'study_roadmap', label: 'Study Roadmap', icon: Compass },
  { id: 'hint', label: 'Guided Hint', icon: Sparkles },
];

export const AiTutorView: React.FC<AiTutorViewProps> = ({ initialRequest }) => {
  const [mode, setMode] = useState<string>('explain_concept');
  const [language, setLanguage] = useState<'english' | 'hinglish'>('english');
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [showCodeBox, setShowCodeBox] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedQuestions, setGeneratedQuestions] = useState<
    { prompt: string; options: string[]; correctIndex: number; explanation: string }[]
  >([]);
  const [genTopic, setGenTopic] = useState('Apex Triggers & Bulkification');
  const [generatingMcq, setGeneratingMcq] = useState(false);

  const sendTutorQuery = async (
    queryPrompt: string,
    queryCode: string,
    queryMode: string,
    queryLang: 'english' | 'hinglish'
  ) => {
    if (!queryPrompt.trim() && !queryCode.trim()) return;
    setLoading(true);
    setError(null);
    const userDisplay = queryCode
      ? `${queryPrompt}\n\n\`\`\`\n${queryCode}\n\`\`\``
      : queryPrompt;

    const updatedHistory: ChatMessage[] = [
      ...messages,
      { role: 'user', content: userDisplay },
    ];
    setMessages(updatedHistory);

    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        throw new Error('Please sign in to use the AI Tutor.');
      }
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          mode: queryMode,
          prompt: queryPrompt,
          code: queryCode,
          language: queryLang,
          history: updatedHistory.slice(-6),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI Tutor request failed.');
      }
      setMessages((prev) => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI Tutor.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialRequest && initialRequest.nonce > 0) {
      const nextLang = initialRequest.language || language;
      setMode(initialRequest.mode || 'explain_concept');
      if (initialRequest.language) setLanguage(initialRequest.language);
      if (initialRequest.code) {
        setCode(initialRequest.code);
        setShowCodeBox(true);
      }
      sendTutorQuery(
        initialRequest.prompt,
        initialRequest.code,
        initialRequest.mode,
        nextLang
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialRequest?.nonce]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = prompt;
    const c = code;
    setPrompt('');
    sendTutorQuery(p, c, mode, language);
  };

  const handleGeneratePracticeMcqs = async () => {
    setGeneratingMcq(true);
    setError(null);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        throw new Error('Please sign in to generate practice questions.');
      }
      const res = await fetch('/api/ai/generate-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          topic: genTopic,
          difficulty: 'intermediate',
          count: 4,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Question generation failed.');
      setGeneratedQuestions(data.questions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate MCQs.');
    } finally {
      setGeneratingMcq(false);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 items-start">
      {/* Center Chat & Explanation Canvas */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col min-h-[640px]">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0176D3]/10 text-[#0176D3] flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                AI Salesforce Tutor
              </h2>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Mode: {AI_MODES.find((m) => m.id === mode)?.label || 'Tutor'}
              </div>
            </div>
          </div>

          {/* English / Hinglish Segmented Toggle */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              onClick={() => setLanguage('english')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                language === 'english'
                  ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Simple English
            </button>
            <button
              onClick={() => setLanguage('hinglish')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                language === 'hinglish'
                  ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Hinglish
            </button>
          </div>
        </div>

        {/* Message History */}
        <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[520px]">
          {messages.length === 0 ? (
            <div className="py-12 text-center max-w-md mx-auto space-y-3">
              <Sparkles className="w-8 h-8 text-[#0176D3] mx-auto" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Ask Anything About Salesforce
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Choose a specialization on the right, toggle between Simple English or Hinglish, paste Apex/SOQL/LWC code, or generate custom practice MCQs.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {[
                  'Explain OWD vs Sharing Rules simply',
                  'Bulkify a Trigger with Set and Map',
                  '4-week Admin + PD1 study roadmap',
                ].map((sample) => (
                  <button
                    key={sample}
                    onClick={() => sendTutorQuery(sample, '', mode, language)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:border-[#0176D3]"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white ml-8'
                    : 'bg-sky-50/60 dark:bg-sky-950/25 border border-sky-200/80 dark:border-sky-900 text-slate-800 dark:text-slate-100 mr-4'
                }`}
              >
                <div className="font-bold text-[11px] mb-1 text-slate-500 dark:text-slate-400">
                  {msg.role === 'user' ? 'You' : 'AI Salesforce Tutor'}
                </div>
                {msg.content}
              </div>
            ))
          )}

          {loading && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-500 animate-pulse">
              Analyzing your Salesforce query...
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
              {error}
            </div>
          )}
        </div>

        {/* Input Composer */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3 bg-slate-50/50 dark:bg-slate-950/40">
          {showCodeBox && (
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={5}
              spellCheck={false}
              placeholder="Paste Apex, SOQL, Formula, or LWC code here..."
              className="w-full p-3 rounded-xl bg-[#0F172A] text-slate-100 font-mono text-xs border border-slate-700 focus:outline-none"
            />
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCodeBox((s) => !s)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {showCodeBox ? 'Hide Code' : '+ Paste Code'}
            </button>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                language === 'hinglish'
                  ? 'Salesforce concept ya Apex doubt poochein (Hinglish)...'
                  : 'Ask about Flows, Apex, SOQL, LWC, or Certifications...'
              }
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0176D3]"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F172A] dark:bg-[#0176D3] text-white text-xs font-semibold disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              Ask
            </button>
          </div>
        </form>
      </div>

      {/* Right Tutor Toolbox & AI Question Generator */}
      <div className="space-y-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Tutor Modes</h3>
          <div className="grid grid-cols-2 gap-2">
            {AI_MODES.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-xl border text-[11px] font-medium transition-colors ${
                    active
                      ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#0176D3]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="truncate max-w-full">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <ListPlus className="w-4 h-4 text-[#0176D3]" />
            AI Practice MCQ Generator
          </h3>
          <input
            type="text"
            value={genTopic}
            onChange={(e) => setGenTopic(e.target.value)}
            placeholder="Topic (e.g., Flow Builder Loops)"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
          />
          <button
            onClick={handleGeneratePracticeMcqs}
            disabled={generatingMcq}
            className="w-full py-2.5 rounded-xl bg-[#0176D3] text-white text-xs font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {generatingMcq ? 'Generating 4 MCQs...' : 'Generate Practice Questions'}
          </button>

          {generatedQuestions.length > 0 && (
            <div className="space-y-3 pt-2 max-h-80 overflow-y-auto">
              {generatedQuestions.map((gq, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1.5 text-[11px]"
                >
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {idx + 1}. {gq.prompt}
                  </div>
                  <div className="text-emerald-700 dark:text-emerald-300 font-medium">
                    Answer: {gq.options?.[gq.correctIndex]}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">{gq.explanation}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
