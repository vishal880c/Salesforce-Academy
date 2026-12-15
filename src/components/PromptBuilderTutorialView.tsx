import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  HelpCircle,
  Layers,
  ListChecks,
  MessageSquare,
  Play,
  RotateCcw,
  Search,
  Wrench,
} from 'lucide-react';
import {
  COMMON_SETUP_PROBLEMS,
  PROJECT_SAMPLE_ACCOUNTS,
  PROMPT_BUILDER_INTRO,
  PROMPT_BUILDER_STEPS,
  TUTORIAL_INTERVIEW_QUESTIONS,
  TUTORIAL_QUIZ_QUESTIONS,
} from '../data/promptBuilderTutorialData';
import { PromptBuilderStepDiagram } from './PromptBuilderStepDiagram';

interface PromptBuilderTutorialViewProps {
  userId: string;
  onAskAi?: (prompt: string, code: string, mode: string, language?: 'english' | 'hinglish') => void;
}

type TutorialSectionId =
  | 'intro'
  | 'step-1'
  | 'step-2'
  | 'step-3'
  | 'step-4'
  | 'step-5'
  | 'step-6'
  | 'step-7'
  | 'step-8'
  | 'step-9'
  | 'step-10'
  | 'troubleshooting'
  | 'project'
  | 'interview'
  | 'quiz';

const SECTION_ORDER: TutorialSectionId[] = [
  'intro',
  'step-1',
  'step-2',
  'step-3',
  'step-4',
  'step-5',
  'step-6',
  'step-7',
  'step-8',
  'step-9',
  'step-10',
  'troubleshooting',
  'project',
  'interview',
  'quiz',
];

interface PersistedTutorialState {
  completedStepIds: string[];
  projectChecks: number[];
  quizScore: number | null;
}

const DEFAULT_PERSISTED: PersistedTutorialState = {
  completedStepIds: [],
  projectChecks: [],
  quizScore: null,
};

export const PromptBuilderTutorialView: React.FC<PromptBuilderTutorialViewProps> = ({
  userId,
  onAskAi,
}) => {
  const storageKey = `sf_academy_pb_tutorial_v1_${userId || 'guest'}`;

  const [persisted, setPersisted] = useState<PersistedTutorialState>(() => {
    if (typeof window === 'undefined') return DEFAULT_PERSISTED;
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return DEFAULT_PERSISTED;
      const parsed = JSON.parse(raw) as Partial<PersistedTutorialState>;
      return {
        completedStepIds: Array.isArray(parsed.completedStepIds) ? parsed.completedStepIds : [],
        projectChecks: Array.isArray(parsed.projectChecks) ? parsed.projectChecks : [],
        quizScore: typeof parsed.quizScore === 'number' ? parsed.quizScore : null,
      };
    } catch {
      return DEFAULT_PERSISTED;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [storageKey, persisted]);

  const [activeSection, setActiveSection] = useState<TutorialSectionId>('intro');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deepDiveOpen, setDeepDiveOpen] = useState<boolean>(true);
  const [errorsOpen, setErrorsOpen] = useState<boolean>(true);

  // Preview simulator state (used on Step 9 and Final Project)
  const [sampleAccountId, setSampleAccountId] = useState<string>(PROJECT_SAMPLE_ACCOUNTS[0].id);
  const [previewGenerated, setPreviewGenerated] = useState<boolean>(true);

  // Interview Q&A state
  const [iqSearch, setIqSearch] = useState('');
  const [openIqNumbers, setOpenIqNumbers] = useState<number[]>([1, 2, 3]);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const completedStepsCount = persisted.completedStepIds.length;
  const totalSteps = PROMPT_BUILDER_STEPS.length;
  const progressPercent = Math.round((completedStepsCount / totalSteps) * 100);
  const courseCompleted =
    completedStepsCount === totalSteps && persisted.quizScore !== null && persisted.quizScore >= 70;

  const activeStep = useMemo(
    () => PROMPT_BUILDER_STEPS.find((s) => s.id === activeSection) || null,
    [activeSection]
  );

  const selectedSampleAccount = useMemo(
    () =>
      PROJECT_SAMPLE_ACCOUNTS.find((a) => a.id === sampleAccountId) || PROJECT_SAMPLE_ACCOUNTS[0],
    [sampleAccountId]
  );

  const currentIdx = SECTION_ORDER.indexOf(activeSection);
  const prevSection = currentIdx > 0 ? SECTION_ORDER[currentIdx - 1] : null;
  const nextSection =
    currentIdx >= 0 && currentIdx < SECTION_ORDER.length - 1
      ? SECTION_ORDER[currentIdx + 1]
      : null;

  const navigateSection = (id: TutorialSectionId) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleStepCompleted = (stepId: string) => {
    setPersisted((prev) => {
      const exists = prev.completedStepIds.includes(stepId);
      const nextIds = exists
        ? prev.completedStepIds.filter((x) => x !== stepId)
        : [...prev.completedStepIds, stepId];
      return { ...prev, completedStepIds: nextIds };
    });
  };

  const toggleProjectCheck = (idx: number) => {
    setPersisted((prev) => {
      const exists = prev.projectChecks.includes(idx);
      const nextChecks = exists
        ? prev.projectChecks.filter((n) => n !== idx)
        : [...prev.projectChecks, idx];
      return { ...prev, projectChecks: nextChecks };
    });
  };

  const handleCopyPrompt = async (id: string, text: string) => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    TUTORIAL_QUIZ_QUESTIONS.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    });
    const pct = Math.round((correct / TUTORIAL_QUIZ_QUESTIONS.length) * 100);
    setQuizSubmitted(true);
    setPersisted((prev) => ({ ...prev, quizScore: pct }));
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const filteredIqs = useMemo(() => {
    const q = iqSearch.trim().toLowerCase();
    if (!q) return TUTORIAL_INTERVIEW_QUESTIONS;
    return TUTORIAL_INTERVIEW_QUESTIONS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    );
  }, [iqSearch]);

  const toggleIq = (num: number) => {
    setOpenIqNumbers((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const sectionLabel = (id: TutorialSectionId): string => {
    if (id === 'intro') return 'Overview & Prerequisites';
    if (id === 'troubleshooting') return 'Common Setup Problems';
    if (id === 'project') return 'Project: Account Summary';
    if (id === 'interview') return '15 Interview Questions';
    if (id === 'quiz') return 'Final MCQ Quiz';
    const found = PROMPT_BUILDER_STEPS.find((s) => s.id === id);
    return found ? `Step ${found.stepNumber}: ${found.shortTitle}` : id;
  };

  const resolvedPromptPreviewText = `You are a professional Salesforce CRM assistant.

Analyze the Account information provided.

Generate a summary containing:
1. Account Name: ${selectedSampleAccount.name}
2. Account Industry: ${selectedSampleAccount.industry || '[Blank in CRM]'}
3. Account Type: ${selectedSampleAccount.type || '[Blank in CRM]'}
4. Account Website: ${selectedSampleAccount.website || '[Blank in CRM]'}

Instructions:
- Use simple English.
- Keep the summary under 100 words.
- Do not invent missing information.
- Use only the provided Salesforce data.`;

  const projectRequirements = [
    'Create a new Prompt Template (Flex or Field Generation) in Setup -> Prompt Builder.',
    'Select Account as the primary Input Resource (Name: Account, Object: Account).',
    'Insert Account Name, Account Industry, Account Type, and Account Website via Insert Resources.',
    'Write simple English AI instructions under 100 words with anti-hallucination guardrails.',
    'Preview the Resolved Prompt and Generated Response in Preview Settings.',
    'Test the prompt across multiple Account records (including records with blank fields).',
    'Save and Activate the Prompt Template and test your readiness in the Final Quiz.',
  ];

  return (
    <div className="space-y-6">
      {/* Top Tutorial Title & Progress Bar Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-[#0176D3]">Beginner-Friendly Setup Guide</span>
              <span aria-hidden="true">·</span>
              <span>10 Guided Steps</span>
              <span aria-hidden="true">·</span>
              <span>Annotated Visual Diagrams</span>
              <span aria-hidden="true">·</span>
              <span>Practical Project &amp; Quiz</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              How to Set Up Salesforce Prompt Builder – Step by Step
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Follow every step from logging into Salesforce and turning on Einstein Generative AI to assigning permissions, grounding CRM Account fields, testing Resolved Prompts, and activating your first live template.
            </p>
          </div>

          <div className="lg:w-72 shrink-0 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Setup Progress
              </span>
              <span className="font-mono font-bold text-[#0176D3] tabular-nums">
                {progressPercent}%
              </span>
            </div>
            <div className="h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  progressPercent === 100 ? 'bg-emerald-600' : 'bg-[#0176D3]'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>{completedStepsCount} of {totalSteps} steps done</span>
              <span>
                {persisted.quizScore !== null ? `Quiz: ${persisted.quizScore}%` : 'Quiz pending'}
              </span>
            </div>
          </div>
        </div>

        {/* Course Completion Message */}
        {courseCompleted && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  Tutorial Complete — First Prompt Template Ready!
                </div>
                <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                  You completed all 10 Prompt Builder setup steps and passed the final quiz ({persisted.quizScore}%). You are ready to integrate Prompt Templates with Flows, Apex, and Agentforce.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigateSection('project')}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white whitespace-nowrap shrink-0 hover:opacity-95"
            >
              Review Final Project
            </button>
          </div>
        )}
      </section>

      {/* Mobile & Tablet Horizontal Step Jump Selector */}
      <div className="lg:hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-2">
        <label htmlFor="pb-mobile-step-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
          Jump to Tutorial Section
        </label>
        <select
          id="pb-mobile-step-select"
          value={activeSection}
          onChange={(e) => navigateSection(e.target.value as TutorialSectionId)}
          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white"
        >
          {SECTION_ORDER.map((id) => {
            const done = persisted.completedStepIds.includes(id);
            return (
              <option key={id} value={id}>
                {done ? '✓ ' : ''}
                {sectionLabel(id)}
              </option>
            );
          })}
        </select>
      </div>

      {/* Main Two-Column Tutorial Layout: Left Sidebar Navigation + Main Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-[276px_minmax(0,1fr)] gap-6 items-start">
        {/* Left Sticky Step Navigation Sidebar */}
        <aside className="hidden lg:block sticky top-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-4">
          <div>
            <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-slate-400">
              Getting Started
            </div>
            <button
              type="button"
              onClick={() => navigateSection('intro')}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                activeSection === 'intro'
                  ? 'bg-[#0176D3] text-white'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Introduction &amp; Prerequisites</span>
            </button>
          </div>

          <div>
            <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-slate-400">
              10-Step Setup Guide
            </div>
            <div className="space-y-1">
              {PROMPT_BUILDER_STEPS.map((step) => {
                const isActive = activeSection === step.id;
                const isDone = persisted.completedStepIds.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => navigateSection(step.id as TutorialSectionId)}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs text-left transition-colors ${
                      isActive
                        ? 'bg-[#0B2241] dark:bg-[#0176D3] text-white font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                          isDone
                            ? 'bg-emerald-600 text-white'
                            : isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3" /> : step.stepNumber}
                      </span>
                      <span className="truncate">{step.shortTitle}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
            <div className="px-2.5 pb-1 text-[11px] font-semibold text-slate-400">
              Practice &amp; Mastery
            </div>
            {(
              [
                { id: 'troubleshooting', label: 'Common Setup Problems', icon: AlertTriangle },
                { id: 'project', label: 'Project: Account Summary', icon: Wrench },
                { id: 'interview', label: '15 Interview Questions', icon: MessageSquare },
                { id: 'quiz', label: 'Final MCQ Quiz', icon: HelpCircle },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateSection(item.id)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                    isActive
                      ? 'bg-[#0176D3] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Main Content Stage */}
        <div className="space-y-5 min-w-0">
          {/* SECTION: INTRODUCTION */}
          {activeSection === 'intro' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#0176D3]">
                  Module Overview · Before You Begin
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Introduction to Salesforce Prompt Builder &amp; Einstein Generative AI
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    What is Salesforce Prompt Builder?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {PROMPT_BUILDER_INTRO.whatIsPromptBuilder}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    What is Einstein Generative AI?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {PROMPT_BUILDER_INTRO.whatIsEinsteinGenAi}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Why Do Teams Use Prompt Builder?
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PROMPT_BUILDER_INTRO.whyUseIt.map((reason, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0176D3] shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Prerequisites Before Setup
                </h3>
                <ol className="space-y-2">
                  {PROMPT_BUILDER_INTRO.prerequisites.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#0176D3]/10 text-[#0176D3] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Supported Salesforce Editions &amp; Feature Availability
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Salesforce Edition</th>
                        <th className="px-4 py-2.5 font-semibold">Prompt Builder Availability</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {PROMPT_BUILDER_INTRO.supportedEditions.map((row) => (
                        <tr key={row.edition}>
                          <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                            {row.edition}
                          </td>
                          <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                            {row.availability}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: STEPS 1-10 */}
          {activeStep && (
            <div className="space-y-5">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
                {/* Step Header & Mark Completed CTA */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#0176D3]">
                        Step {activeStep.stepNumber} of {totalSteps}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{activeStep.estimatedMinutes} min</span>
                      {persisted.completedStepIds.includes(activeStep.id) && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            Completed
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {activeStep.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeStep.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleStepCompleted(activeStep.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      persisted.completedStepIds.includes(activeStep.id)
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-[#0176D3] text-white hover:bg-[#0B5CAB]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {persisted.completedStepIds.includes(activeStep.id)
                        ? 'Step Completed'
                        : 'Mark Step as Completed'}
                    </span>
                  </button>
                </div>

                {/* Exact Step-by-Step Instructions */}
                <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-[#0176D3]" />
                    <span>Exact Steps to Follow in Salesforce</span>
                  </h3>
                  <ol className="space-y-2">
                    {activeStep.actionChecklist.map((instruction, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#0B2241] dark:bg-[#0176D3] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {i + 1}
                        </span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Annotated Interactive UI Diagram */}
                <PromptBuilderStepDiagram
                  stepNumber={activeStep.stepNumber}
                  caption={activeStep.diagramCaption}
                  hotspots={activeStep.diagramHotspots}
                />

                {/* Step 8 Special: Prompt Template Code Block + Copy Button + Insert Resources Reference */}
                {activeStep.promptExampleText && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {activeStep.promptExampleTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyPrompt('step8-prompt', activeStep.promptExampleText || '')
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0176D3] text-white text-xs font-semibold hover:bg-[#0B5CAB] whitespace-nowrap shrink-0"
                      >
                        {copiedId === 'step8-prompt' ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Prompt</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                      {activeStep.promptExampleText}
                    </pre>

                    {activeStep.resourceTokens && (
                      <div className="px-4 py-3 bg-sky-50/70 dark:bg-sky-950/20 border-t border-slate-200 dark:border-slate-800 space-y-2">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          How to Insert Account Fields Using Insert Resources:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeStep.resourceTokens.map((rt) => (
                            <div
                              key={rt.token}
                              className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                            >
                              <code className="font-mono font-semibold text-[#0176D3]">
                                {rt.token}
                              </code>
                              <p className="text-slate-600 dark:text-slate-300 mt-1">{rt.meaning}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 9 Special: Interactive Preview & Resolved Prompt Tester */}
                {activeStep.stepNumber === 9 && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 p-4 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          Interactive Preview &amp; Resolved Prompt Simulator
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          Choose a sample Account record to compare the grounded Resolved Prompt against the Generated Response.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label="Select sample Account record"
                          value={sampleAccountId}
                          onChange={(e) => {
                            setSampleAccountId(e.target.value);
                            setPreviewGenerated(true);
                          }}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white"
                        >
                          {PROJECT_SAMPLE_ACCOUNTS.map((acc) => (
                            <option key={acc.id} value={acc.id}>
                              {acc.name}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => setPreviewGenerated(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0176D3] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Run Preview</span>
                        </button>
                      </div>
                    </div>

                    {previewGenerated && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Resolved Prompt (Sent to LLM)
                          </div>
                          <pre className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                            {resolvedPromptPreviewText}
                          </pre>
                        </div>
                        <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900 p-3.5 space-y-2">
                          <div className="text-xs font-bold text-[#0176D3]">
                            Generated Response (Returned to User)
                          </div>
                          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                            {selectedSampleAccount.expectedSummary}
                          </p>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                            Test Note: {selectedSampleAccount.note}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Expandable Deep-Dive Explanation */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setDeepDiveOpen((v) => !v)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between text-left text-xs sm:text-sm font-bold text-slate-900 dark:text-white"
                  >
                    <span>{activeStep.deepDiveTitle}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        deepDiveOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {deepDiveOpen && (
                    <div className="p-4 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {activeStep.deepDivePoints.map((pt, idx) => (
                        <p key={idx} className="leading-relaxed">
                          • {pt}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Expandable Step Common Errors & Solutions */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setErrorsOpen((v) => !v)}
                    className="w-full px-4 py-3 bg-amber-50/70 dark:bg-amber-950/20 flex items-center justify-between text-left text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200"
                  >
                    <span className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Common Errors &amp; Quick Fixes for Step {activeStep.stepNumber}</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-amber-700 dark:text-amber-300 transition-transform ${
                        errorsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {errorsOpen && (
                    <div className="p-4 space-y-3 bg-white dark:bg-slate-900">
                      {activeStep.commonErrors.map((err, idx) => (
                        <div key={idx} className="text-xs sm:text-sm space-y-1">
                          <div className="font-semibold text-slate-900 dark:text-white">
                            Issue: {err.symptom}
                          </div>
                          <div className="text-slate-600 dark:text-slate-300">
                            Solution: {err.solution}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SECTION: COMMON SETUP PROBLEMS */}
          {activeSection === 'troubleshooting' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#0176D3]">
                  Troubleshooting Guide
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Common Prompt Builder Setup Problems &amp; Solutions
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Prompt Builder availability depends on your <strong>Salesforce edition</strong>, <strong>Einstein licenses</strong>, <strong>org configuration (such as Data 360)</strong>, and <strong>user permissions</strong>. Use these solutions to unblock every common setup issue.
                </p>
              </div>

              <div className="space-y-3">
                {COMMON_SETUP_PROBLEMS.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.problem}
                      </h3>
                      <span className="text-xs font-medium text-amber-700 dark:text-amber-300">
                        {item.dependencyNote}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-800 dark:text-slate-100">Why it happens:</strong>{' '}
                      {item.likelyCause}
                    </p>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[#0176D3]">How to Fix:</div>
                      <ul className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        {item.resolutionSteps.map((step, idx) => (
                          <li key={idx}>• {step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: FINAL PRACTICAL PROJECT */}
          {activeSection === 'project' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#0176D3]">
                    Hands-On Capstone Build · {persisted.projectChecks.length}/{projectRequirements.length} Done
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Project: AI Account Summary Generator
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Build and test your first end-to-end Prompt Template in Salesforce using real Account records and verify accuracy on incomplete records.
                  </p>
                </div>

                {onAskAi && (
                  <button
                    type="button"
                    onClick={() =>
                      onAskAi(
                        'Walk me through customizing the AI Account Summary Generator Prompt Template and calling it from a Record-Triggered Flow.',
                        resolvedPromptPreviewText,
                        'explain_concept'
                      )
                    }
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#0176D3] whitespace-nowrap shrink-0"
                  >
                    Ask AI Tutor About Project
                  </button>
                )}
              </div>

              {/* Interactive Project Checklist */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Project Requirements Checklist (Click to Track)
                </h3>
                <div className="space-y-2">
                  {projectRequirements.map((req, idx) => {
                    const checked = persisted.projectChecks.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleProjectCheck(idx)}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left text-xs sm:text-sm transition-colors ${
                          checked
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                            checked
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span>
                          {idx + 1}. {req}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Multi-Record Account Sample Tester */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 bg-slate-50/70 dark:bg-slate-800/30">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Test Expected Output With Sample Account Records
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Switch between multiple sample Account records to inspect CRM inputs and expected AI output.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECT_SAMPLE_ACCOUNTS.map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => setSampleAccountId(acc.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          sampleAccountId === acc.id
                            ? 'bg-[#0176D3] text-white'
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {acc.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white">
                      Sample Salesforce Account Record
                    </div>
                    <div className="grid grid-cols-[110px_1fr] gap-y-1.5">
                      <span className="text-slate-500">Account Name:</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {selectedSampleAccount.name}
                      </span>
                      <span className="text-slate-500">Industry:</span>
                      <span className="text-slate-800 dark:text-slate-200">
                        {selectedSampleAccount.industry || '— (Blank)'}
                      </span>
                      <span className="text-slate-500">Type:</span>
                      <span className="text-slate-800 dark:text-slate-200">
                        {selectedSampleAccount.type || '— (Blank)'}
                      </span>
                      <span className="text-slate-500">Website:</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200">
                        {selectedSampleAccount.website || '— (Blank)'}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900 p-4 space-y-2">
                    <div className="text-xs font-bold text-[#0176D3]">
                      Expected Prompt Builder Output
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                      {selectedSampleAccount.expectedSummary}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {selectedSampleAccount.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: 15 INTERVIEW QUESTIONS */}
          {activeSection === 'interview' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#0176D3]">
                    Interview Preparation · 15 Core Questions
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Salesforce Prompt Builder Interview Questions &amp; Answers
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIqNumbers(TUTORIAL_INTERVIEW_QUESTIONS.map((q) => q.number))
                    }
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0"
                  >
                    Expand All
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenIqNumbers([])}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0"
                  >
                    Collapse All
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={iqSearch}
                  onChange={(e) => setIqSearch(e.target.value)}
                  placeholder="Filter 15 interview questions (e.g. Grounding, Flex, Trust Layer, Flow)..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0176D3]"
                />
              </div>

              <div className="space-y-2.5">
                {filteredIqs.map((iq) => {
                  const isOpen = openIqNumbers.includes(iq.number);
                  return (
                    <div
                      key={iq.number}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleIq(iq.number)}
                        className="w-full px-4 py-3 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3 text-left"
                      >
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          <span className="font-mono text-[#0176D3] mr-2 tabular-nums">
                            {String(iq.number).padStart(2, '0')}.
                          </span>
                          {iq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {iq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECTION: INTERACTIVE MCQ QUIZ */}
          {activeSection === 'quiz' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#0176D3]">
                    Knowledge Verification · 10 Multiple-Choice Questions
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Prompt Builder Setup Tutorial Quiz
                  </h2>
                </div>

                {quizSubmitted && (
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#0176D3] whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Quiz</span>
                  </button>
                )}
              </div>

              {quizSubmitted && (
                <div
                  className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                    (persisted.quizScore ?? 0) >= 70
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-bold tabular-nums">
                      Score: {persisted.quizScore}% (
                      {
                        TUTORIAL_QUIZ_QUESTIONS.filter(
                          (q) => quizAnswers[q.id] === q.correctIndex
                        ).length
                      }{' '}
                      of {TUTORIAL_QUIZ_QUESTIONS.length} correct)
                    </div>
                    <div className="text-xs">
                      {(persisted.quizScore ?? 0) >= 70
                        ? 'Great work! Make sure all 10 setup steps are marked Completed to earn full tutorial completion.'
                        : 'Review the explanations below and retake the quiz to reach 70% or higher.'}
                    </div>
                  </div>
                  {completedStepsCount < totalSteps && (
                    <button
                      type="button"
                      onClick={() => navigateSection('step-1')}
                      className="px-3.5 py-2 rounded-lg bg-[#0176D3] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      Complete Remaining Steps
                    </button>
                  )}
                </div>
              )}

              <div className="space-y-4">
                {TUTORIAL_QUIZ_QUESTIONS.map((q, qIdx) => {
                  const chosen = quizAnswers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 space-y-3"
                    >
                      <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        <span className="text-[#0176D3] font-mono mr-2 tabular-nums">
                          Q{qIdx + 1}.
                        </span>
                        {q.question}
                      </div>

                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isCorrectOption = q.correctIndex === optIdx;

                          let styleClass =
                            'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]';

                          if (quizSubmitted) {
                            if (isCorrectOption) {
                              styleClass =
                                'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                            } else if (isSelected) {
                              styleClass =
                                'bg-red-50 dark:bg-red-950/30 border-red-400 text-red-900 dark:text-red-200';
                            }
                          } else if (isSelected) {
                            styleClass =
                              'bg-sky-50 dark:bg-sky-950/30 border-[#0176D3] text-[#0B2241] dark:text-sky-200 font-semibold';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors ${styleClass}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                          <strong className="text-slate-800 dark:text-slate-100">
                            Explanation:
                          </strong>{' '}
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!quizSubmitted && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {Object.keys(quizAnswers).length} of {TUTORIAL_QUIZ_QUESTIONS.length} answered
                  </span>
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2.5 rounded-xl bg-[#0176D3] text-white text-xs sm:text-sm font-semibold hover:bg-[#0B5CAB]"
                  >
                    Submit Quiz
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Bottom Previous Step / Next Step Footer Navigation */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevSection}
              onClick={() => prevSection && navigateSection(prevSection)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-[#0176D3] whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{prevSection ? `Previous: ${sectionLabel(prevSection)}` : 'Start'}</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Layers className="w-3.5 h-3.5 text-[#0176D3]" />
              <span>{sectionLabel(activeSection)}</span>
            </div>

            <button
              type="button"
              disabled={!nextSection}
              onClick={() => nextSection && navigateSection(nextSection)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white text-xs font-semibold disabled:opacity-40 hover:opacity-95 whitespace-nowrap shrink-0"
            >
              <span>{nextSection ? `Next: ${sectionLabel(nextSection)}` : 'Completed'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
