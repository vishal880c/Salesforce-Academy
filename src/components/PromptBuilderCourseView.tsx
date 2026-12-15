import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  HelpCircle,
  LayoutDashboard,
  ListChecks,
  Menu,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import {
  ALL_COURSE_LESSONS,
  CourseLesson,
  CourseModule,
  PROMPT_BUILDER_COURSE_MODULES,
} from '../data/promptBuilderCourseData';
import { PromptBuilderCourseDiagram } from './PromptBuilderCourseDiagram';

interface PromptBuilderCourseViewProps {
  userId: string;
  initialLessonRequest?: { lessonId: string; nonce: number } | null;
  onAskAi?: (prompt: string, code: string, mode: string, language?: 'english' | 'hinglish') => void;
}

interface PersistedCourseProgress {
  completedLessonIds: string[];
  quizAnswersByQuestion: Record<string, number>;
  submittedLessonQuizzes: string[];
  lastLessonId: string | null;
}

const DEFAULT_PROGRESS: PersistedCourseProgress = {
  completedLessonIds: [],
  quizAnswersByQuestion: {},
  submittedLessonQuizzes: [],
  lastLessonId: null,
};

export const PromptBuilderCourseView: React.FC<PromptBuilderCourseViewProps> = ({
  userId,
  initialLessonRequest,
  onAskAi,
}) => {
  const storageKey = `sf_academy_pb_course_v1_${userId || 'guest'}`;

  const [progress, setProgress] = useState<PersistedCourseProgress>(() => {
    if (typeof window === 'undefined') return DEFAULT_PROGRESS;
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<PersistedCourseProgress>;
      return {
        completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
        quizAnswersByQuestion:
          parsed.quizAnswersByQuestion && typeof parsed.quizAnswersByQuestion === 'object'
            ? parsed.quizAnswersByQuestion
            : {},
        submittedLessonQuizzes: Array.isArray(parsed.submittedLessonQuizzes)
          ? parsed.submittedLessonQuizzes
          : [],
        lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null,
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [storageKey, progress]);

  // Initial default view is always Course Dashboard
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [expandedModuleIds, setExpandedModuleIds] = useState<string[]>(['course-m1']);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openInterviewKey, setOpenInterviewKey] = useState<string | null>(null);

  const totalModules = PROMPT_BUILDER_COURSE_MODULES.length; // 13
  const totalLessons = ALL_COURSE_LESSONS.length; // 53
  const completedCount = progress.completedLessonIds.length;
  const completionPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const activeLessonIndex = useMemo(() => {
    if (!selectedLessonId) return -1;
    return ALL_COURSE_LESSONS.findIndex((l) => l.id === selectedLessonId);
  }, [selectedLessonId]);

  const activeLesson: CourseLesson | null =
    activeLessonIndex >= 0 ? ALL_COURSE_LESSONS[activeLessonIndex] : null;

  const prevLesson = activeLessonIndex > 0 ? ALL_COURSE_LESSONS[activeLessonIndex - 1] : null;
  const nextLesson =
    activeLessonIndex >= 0 && activeLessonIndex < ALL_COURSE_LESSONS.length - 1
      ? ALL_COURSE_LESSONS[activeLessonIndex + 1]
      : null;

  // Next suggested lesson for "Continue Learning" (never stay stuck on an already-completed lastLessonId)
  const continueTargetLesson = useMemo(() => {
    const firstIncomplete = ALL_COURSE_LESSONS.find(
      (l) => !progress.completedLessonIds.includes(l.id)
    );
    if (progress.lastLessonId) {
      const found = ALL_COURSE_LESSONS.find((l) => l.id === progress.lastLessonId);
      if (found && !progress.completedLessonIds.includes(found.id)) {
        return found;
      }
    }
    return firstIncomplete || ALL_COURSE_LESSONS[0];
  }, [progress.lastLessonId, progress.completedLessonIds]);

  const continueTargetModule = useMemo(
    () =>
      PROMPT_BUILDER_COURSE_MODULES.find((m) => m.id === continueTargetLesson.moduleId) ||
      PROMPT_BUILDER_COURSE_MODULES[0],
    [continueTargetLesson]
  );

  // Filtered modules & lessons for sidebar search
  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PROMPT_BUILDER_COURSE_MODULES;

    return PROMPT_BUILDER_COURSE_MODULES.map((mod) => {
      const modMatches =
        mod.title.toLowerCase().includes(q) || mod.description.toLowerCase().includes(q);
      const matchingLessons = mod.lessons.filter(
        (lesson) =>
          lesson.title.toLowerCase().includes(q) ||
          lesson.summary.toLowerCase().includes(q) ||
          lesson.definitions.some(
            (d) => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)
          )
      );
      if (modMatches) return mod;
      if (matchingLessons.length > 0) return { ...mod, lessons: matchingLessons };
      return null;
    }).filter((m): m is CourseModule => m !== null);
  }, [searchQuery]);

  const openLesson = (lessonId: string) => {
    const lesson = ALL_COURSE_LESSONS.find((l) => l.id === lessonId);
    if (!lesson) return;
    setSelectedLessonId(lesson.id);
    setExpandedModuleIds((prev) =>
      prev.includes(lesson.moduleId) ? prev : [...prev, lesson.moduleId]
    );
    setProgress((prev) => ({ ...prev, lastLessonId: lesson.id }));
    setOpenInterviewKey(`${lesson.id}-qa-0`);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (initialLessonRequest && initialLessonRequest.nonce > 0) {
      openLesson(initialLessonRequest.lessonId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLessonRequest?.nonce]);

  const toggleModuleAccordion = (moduleId: string) => {
    setExpandedModuleIds((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const toggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const handleSelectQuizOption = (questionId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswersByQuestion: {
        ...prev.quizAnswersByQuestion,
        [questionId]: optionIndex,
      },
    }));
  };

  const handleSubmitLessonQuiz = (lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      submittedLessonQuizzes: prev.submittedLessonQuizzes.includes(lessonId)
        ? prev.submittedLessonQuizzes
        : [...prev.submittedLessonQuizzes, lessonId],
    }));
  };

  const handleRetakeLessonQuiz = (lesson: CourseLesson) => {
    setProgress((prev) => {
      const updatedAnswers = { ...prev.quizAnswersByQuestion };
      lesson.quiz.forEach((q) => {
        delete updatedAnswers[q.id];
      });
      return {
        ...prev,
        quizAnswersByQuestion: updatedAnswers,
        submittedLessonQuizzes: prev.submittedLessonQuizzes.filter((id) => id !== lesson.id),
      };
    });
  };

  const handleCopyCode = async (key: string, text: string) => {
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
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  // Quiz score calculation for active lesson
  const activeQuizStats = useMemo(() => {
    if (!activeLesson) return { total: 0, answered: 0, correct: 0, submitted: false };
    const total = activeLesson.quiz.length;
    const submitted = progress.submittedLessonQuizzes.includes(activeLesson.id);
    let answered = 0;
    let correct = 0;
    activeLesson.quiz.forEach((q) => {
      const selected = progress.quizAnswersByQuestion[q.id];
      if (typeof selected === 'number') {
        answered += 1;
        if (selected === q.correctIndex) correct += 1;
      }
    });
    return { total, answered, correct, submitted };
  }, [activeLesson, progress.quizAnswersByQuestion, progress.submittedLessonQuizzes]);

  const sidebarContent = (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Dashboard Button */}
      <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
        <button
          onClick={() => {
            setSelectedLessonId(null);
            setMobileNavOpen(false);
          }}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
            selectedLessonId === null
              ? 'bg-[#0176D3] text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <span className="flex items-center gap-2">
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Course Dashboard</span>
          </span>
          <span className="text-[11px] tabular-nums opacity-90">{completionPercent}%</span>
        </button>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics or lessons..."
            className="w-full pl-8 pr-7 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0176D3]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Accordion List of 13 Modules */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-1.5">
        {filteredModules.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500">
            No modules or lessons match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          filteredModules.map((mod) => {
            const isSearching = searchQuery.trim().length > 0;
            const isExpanded = isSearching || expandedModuleIds.includes(mod.id);
            const modCompleted = mod.lessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;

            return (
              <div
                key={mod.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <button
                  onClick={() => toggleModuleAccordion(mod.id)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {mod.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {mod.level} · {modCompleted}/{mod.lessons.length} done
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-100 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950/50 p-1.5 space-y-1">
                    {mod.lessons.map((lesson) => {
                      const done = progress.completedLessonIds.includes(lesson.id);
                      const isCurrent = selectedLessonId === lesson.id;
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => openLesson(lesson.id)}
                          className={`w-full flex items-start gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors ${
                            isCurrent
                              ? 'bg-[#0176D3] text-white font-semibold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="mt-0.5 shrink-0">
                            {done ? (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 ${
                                  isCurrent ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                                }`}
                              />
                            ) : (
                              <span
                                className={`inline-block w-3.5 h-3.5 rounded-full border ${
                                  isCurrent
                                    ? 'border-white/80'
                                    : 'border-slate-300 dark:border-slate-600'
                                }`}
                              />
                            )}
                          </span>
                          <span className="leading-snug flex-1">
                            {lesson.moduleNumber}.{lesson.lessonNumber} {lesson.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Mobile Sidebar Bar */}
      <div className="lg:hidden flex items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
        <button
          onClick={() => setMobileNavOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0176D3] text-white text-xs font-bold whitespace-nowrap shrink-0"
        >
          <Menu className="w-4 h-4" />
          <span>Course Menu ({totalModules} Modules)</span>
        </button>
        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
          {completedCount} / {totalLessons} Lessons ({completionPercent}%)
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-slate-900/50"
          />
          <div className="relative w-[310px] max-w-[88vw] h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-10">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                Prompt Builder Course
              </span>
              <button
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close course navigation"
                className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </div>
        </div>
      )}

      {/* Desktop Two-Zone Shell */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-6 items-start">
        {/* Desktop Persistent Sidebar */}
        <aside className="hidden lg:flex flex-col sticky top-28 h-[calc(100vh-8rem)] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          {sidebarContent}
        </aside>

        {/* Main Workspace */}
        <div className="min-w-0 space-y-6">
          {activeLesson === null ? (
            /* ============================================================
             * INITIAL DEFAULT VIEW: COURSE DASHBOARD
             * ============================================================ */
            <div className="space-y-6">
              {/* Hero & Continue Learning Spotlight */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0176D3]">
                      Complete 13-Module Learning Platform · Beginner to Advanced
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      Salesforce Prompt Builder Mastery
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Learn Prompt Builder step by step—from org setup, grounding, and prompt
                      engineering to Einstein Trust Layer security, Flow Builder, Apex ConnectApi,
                      Agentforce integration, and five real-world CRM projects.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      onClick={() => openLesson(continueTargetLesson.id)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0176D3] hover:bg-[#0160AD] text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>
                        {completedCount === 0 && !progress.lastLessonId
                          ? 'Start Module 1'
                          : 'Continue Learning'}
                      </span>
                    </button>

                    <button
                      onClick={() => openLesson(ALL_COURSE_LESSONS[0].id)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-4 h-4 text-[#0176D3]" />
                      <span>Browse Lesson 1.1</span>
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      Current Focus:{' '}
                      <span className="text-[#0176D3] font-bold">
                        {continueTargetModule.title}
                      </span>{' '}
                      · Lesson {continueTargetLesson.moduleNumber}.
                      {continueTargetLesson.lessonNumber} {continueTargetLesson.title}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                      {completedCount} of {totalLessons} lessons ({completionPercent}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0176D3] transition-all duration-300"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Total Modules
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
                    {totalModules}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Structured path</div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Total Lessons
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
                    {totalLessons}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Includes 5 Projects</div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Completed Lessons
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">
                    {completedCount}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {totalLessons - completedCount} remaining
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Course Completion
                  </div>
                  <div className="text-2xl font-extrabold text-[#0176D3] mt-1 tabular-nums">
                    {completionPercent}%
                  </div>
                  <div className="text-xs text-slate-500 mt-1">Saved automatically</div>
                </div>
              </div>

              {/* 13 Module Curriculum Cards Grid */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Course Curriculum (13 Modules)
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Select any module or lesson to start learning
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PROMPT_BUILDER_COURSE_MODULES.map((mod) => {
                    const modDone = mod.lessons.filter((l) =>
                      progress.completedLessonIds.includes(l.id)
                    ).length;
                    const modPct = Math.round((modDone / mod.lessons.length) * 100);
                    const nextModLesson =
                      mod.lessons.find((l) => !progress.completedLessonIds.includes(l.id)) ||
                      mod.lessons[0];

                    return (
                      <div
                        key={mod.id}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-[#0176D3]/60 transition-colors"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#0176D3]">
                              {mod.level} · {mod.lessons.length} Lessons
                            </span>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                              {modDone}/{mod.lessons.length} completed
                            </span>
                          </div>
                          <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                            {mod.title}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {mod.description}
                          </p>

                          {/* Mini lesson quick-jump links */}
                          <div className="pt-1 space-y-1">
                            {mod.lessons.map((lesson) => {
                              const isDone = progress.completedLessonIds.includes(lesson.id);
                              return (
                                <button
                                  key={lesson.id}
                                  onClick={() => openLesson(lesson.id)}
                                  className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs hover:bg-[#F8FAFC] dark:hover:bg-slate-800 transition-colors"
                                >
                                  <span className="flex items-center gap-2 min-w-0">
                                    {isDone ? (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                    ) : (
                                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                    )}
                                    <span className="truncate text-slate-700 dark:text-slate-200 font-medium">
                                      {lesson.moduleNumber}.{lesson.lessonNumber} {lesson.title}
                                    </span>
                                  </span>
                                  <span className="text-[11px] text-slate-400 shrink-0 tabular-nums">
                                    {lesson.estimatedMinutes}m
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                          <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-emerald-500 transition-all"
                              style={{ width: `${modPct}%` }}
                            />
                          </div>
                          <button
                            onClick={() => openLesson(nextModLesson.id)}
                            className="px-3.5 py-1.5 rounded-lg bg-[#0B2241] dark:bg-[#0176D3] text-white text-xs font-bold hover:opacity-90 whitespace-nowrap shrink-0"
                          >
                            {modDone === 0 ? 'Start Module' : modDone === mod.lessons.length ? 'Review' : 'Resume'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* ============================================================
             * ACTIVE LESSON WORKSPACE
             * ============================================================ */
            <div className="space-y-6">
              {/* Lesson Header Card */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedLessonId(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0176D3] hover:underline whitespace-nowrap shrink-0"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Back to Course Dashboard</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {activeLesson.estimatedMinutes} min
                    </span>
                    <button
                      onClick={() => toggleLessonComplete(activeLesson.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                        progress.completedLessonIds.includes(activeLesson.id)
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-[#0176D3] text-white hover:bg-[#0160AD]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {progress.completedLessonIds.includes(activeLesson.id)
                          ? 'Lesson Completed'
                          : 'Mark Lesson as Completed'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#0176D3]">
                    Module {activeLesson.moduleNumber} · Lesson {activeLesson.moduleNumber}.
                    {activeLesson.lessonNumber} (Step {activeLessonIndex + 1} of {totalLessons})
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {activeLesson.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeLesson.summary}
                  </p>
                </div>
              </div>

              {/* Simple Definitions */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#0176D3]" />
                  <span>Key Terms &amp; Simple Definitions</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeLesson.definitions.map((def) => (
                    <div
                      key={def.term}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950/60 p-4 space-y-1.5"
                    >
                      <div className="text-xs font-extrabold text-[#0176D3]">{def.term}</div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {def.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Explanation + Visual Diagram */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Detailed Explanation
                </h3>
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeLesson.detailedExplanation.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <PromptBuilderCourseDiagram
                  moduleNumber={activeLesson.moduleNumber}
                  lessonTitle={activeLesson.title}
                  highlight={activeLesson.diagramHighlight}
                />
              </div>

              {/* Real-World Example + Step-by-Step Practical Instructions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#0176D3]" />
                    <span>Real-World Example</span>
                  </h3>
                  <div className="space-y-3 text-xs leading-relaxed">
                    <div>
                      <div className="font-bold text-slate-500 dark:text-slate-400">Company</div>
                      <div className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                        {activeLesson.realWorldExample.company}
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-slate-500 dark:text-slate-400">Scenario</div>
                      <p className="text-slate-700 dark:text-slate-300 mt-0.5">
                        {activeLesson.realWorldExample.scenario}
                      </p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3">
                      <div className="font-bold text-emerald-800 dark:text-emerald-300">Outcome</div>
                      <p className="text-emerald-900 dark:text-emerald-200 mt-0.5">
                        {activeLesson.realWorldExample.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-[#0176D3]" />
                    <span>Step-by-Step Instructions</span>
                  </h3>
                  <ol className="space-y-2.5">
                    {activeLesson.stepByStepInstructions.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-[#EEF4FF] dark:bg-slate-800 text-[#0176D3] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Copyable Prompt & Code Examples */}
              {activeLesson.codeBlocks.length > 0 && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-[#0176D3]" />
                      <span>Prompt &amp; Code Examples</span>
                    </h3>
                    {onAskAi && (
                      <button
                        onClick={() =>
                          onAskAi(
                            `Explain this Prompt Builder lesson topic "${activeLesson.title}" with an extra example.`,
                            activeLesson.codeBlocks[0]?.code || '',
                            'explain_concept',
                            'english'
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#0176D3]" />
                        <span>Ask AI Tutor</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    {activeLesson.codeBlocks.map((block, idx) => {
                      const cKey = `${activeLesson.id}-code-${idx}`;
                      const isCopied = copiedKey === cKey;
                      return (
                        <div
                          key={cKey}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-[#0F172A]"
                        >
                          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-slate-100 truncate">
                              {block.title} · {block.language.toUpperCase()}
                            </span>
                            <button
                              onClick={() => handleCopyCode(cKey, block.code)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 text-xs text-sky-100 font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap">
                            {block.code}
                          </pre>
                          {block.caption && (
                            <div className="px-4 py-2 bg-slate-900/80 border-t border-slate-800 text-[11px] text-slate-400">
                              {block.caption}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Common Errors & Solutions + Interview Q&A */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span>Common Errors &amp; Solutions</span>
                  </h3>
                  <div className="space-y-3">
                    {activeLesson.commonErrors.map((err, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 p-3.5 space-y-1.5 text-xs"
                      >
                        <div className="font-bold text-amber-900 dark:text-amber-200">
                          Issue: {err.error}
                        </div>
                        <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">
                            Fix:{' '}
                          </span>
                          {err.solution}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#0176D3]" />
                    <span>Interview Questions &amp; Answers</span>
                  </h3>
                  <div className="space-y-2.5">
                    {activeLesson.interviewQAs.map((qa, idx) => {
                      const qaKey = `${activeLesson.id}-qa-${idx}`;
                      const isOpen = openInterviewKey === qaKey;
                      return (
                        <div
                          key={qaKey}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950/50 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenInterviewKey(openInterviewKey === qaKey ? null : qaKey)
                            }
                            className="w-full flex items-center justify-between gap-2 px-3.5 py-3 text-left text-xs font-bold text-slate-900 dark:text-white"
                          >
                            <span>{qa.question}</span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-3.5 pb-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/70 dark:border-slate-800 pt-2.5">
                              {qa.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Interactive MCQ Knowledge Check */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#0176D3]" />
                      <span>Lesson Knowledge Check</span>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Verify your understanding before moving to the next lesson
                    </p>
                  </div>

                  {activeQuizStats.submitted && (
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-extrabold text-[#0176D3] tabular-nums">
                        Score: {activeQuizStats.correct} / {activeQuizStats.total} Correct
                      </span>
                      <button
                        onClick={() => handleRetakeLessonQuiz(activeLesson)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retake</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {activeLesson.quiz.map((q, qIdx) => {
                    const selected = progress.quizAnswersByQuestion[q.id];
                    const isSubmitted = activeQuizStats.submitted;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950/60 p-4 space-y-3"
                      >
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          Q{qIdx + 1}. {q.question}
                        </div>
                        <div className="space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = selected === optIdx;
                            const isCorrect = optIdx === q.correctIndex;

                            let optionStyle =
                              'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]';

                            if (isSubmitted) {
                              if (isCorrect) {
                                optionStyle =
                                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                              } else if (isSelected && !isCorrect) {
                                optionStyle =
                                  'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                              }
                            } else if (isSelected) {
                              optionStyle =
                                'border-[#0176D3] bg-[#EEF4FF] dark:bg-sky-950/40 text-[#0B2241] dark:text-white font-semibold';
                            }

                            return (
                              <button
                                key={optIdx}
                                disabled={isSubmitted}
                                onClick={() => handleSelectQuizOption(q.id, optIdx)}
                                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-left text-xs transition-colors ${optionStyle}`}
                              >
                                <span>{opt}</span>
                                {isSubmitted && isCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {isSubmitted && (
                          <div className="pt-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200/70 dark:border-slate-800">
                            <span className="font-bold text-slate-900 dark:text-white">
                              Explanation:{' '}
                            </span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!activeQuizStats.submitted && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {activeQuizStats.answered < activeQuizStats.total
                        ? `Select an answer for every question (${activeQuizStats.answered}/${activeQuizStats.total} answered)`
                        : `All ${activeQuizStats.total} questions answered — ready to check`}
                    </span>
                    <button
                      disabled={activeQuizStats.answered < activeQuizStats.total}
                      onClick={() => handleSubmitLessonQuiz(activeLesson.id)}
                      className="px-5 py-2.5 rounded-xl bg-[#0176D3] hover:bg-[#0160AD] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      Check Answers
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom Previous / Complete / Next Footer */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  disabled={!prevLesson}
                  onClick={() => prevLesson && openLesson(prevLesson.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>
                    {prevLesson
                      ? `Previous: ${prevLesson.moduleNumber}.${prevLesson.lessonNumber}`
                      : 'First Lesson'}
                  </span>
                </button>

                <button
                  onClick={() => toggleLessonComplete(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 ${
                    progress.completedLessonIds.includes(activeLesson.id)
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {progress.completedLessonIds.includes(activeLesson.id)
                      ? 'Completed'
                      : 'Mark Completed'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    if (nextLesson) {
                      openLesson(nextLesson.id);
                    } else {
                      setSelectedLessonId(null);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0176D3] hover:bg-[#0160AD] text-white text-xs font-bold whitespace-nowrap shrink-0"
                >
                  <span>
                    {nextLesson
                      ? `Next: ${nextLesson.moduleNumber}.${nextLesson.lessonNumber}`
                      : 'Finish & Return to Dashboard'}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
