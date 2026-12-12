import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Code2,
  FileText,
  HelpCircle,
  Layers,
  ListChecks,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react';
import { ALL_MODULES, TRACK_CATALOG } from '../data/tracks/advancedAndIndex';
import { CourseRecord, CurriculumModule, TrackId, UserProfile } from '../types/academy';
import { createSubmission } from '../services/academyDb';
import { ModuleDiagram } from './ModuleDiagram';

interface CurriculumViewProps {
  user: UserProfile | null;
  selectedTrackId: TrackId;
  selectedModuleId: string;
  onSelectTrack: (trackId: TrackId) => void;
  onSelectModule: (moduleId: string) => void;
  completedLessonIds: string[];
  bookmarks: string[];
  customCourses: CourseRecord[];
  onToggleComplete: (moduleId: string) => Promise<void>;
  onToggleBookmark: (moduleId: string) => Promise<void>;
  onOpenQuiz: (moduleId: string) => void;
  onAskAi: (prompt: string, code: string, mode: string, language?: 'english' | 'hinglish') => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  user,
  selectedTrackId,
  selectedModuleId,
  onSelectTrack,
  onSelectModule,
  completedLessonIds,
  bookmarks,
  customCourses,
  onToggleComplete,
  onToggleBookmark,
  onOpenQuiz,
  onAskAi,
}) => {
  const [activeSection, setActiveSection] = useState<string>('all');
  const [assignmentText, setAssignmentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [openAnswerIdx, setOpenAnswerIdx] = useState<number | null>(0);
  const [syllabusExpanded, setSyllabusExpanded] = useState<boolean>(false);

  const trackModules = useMemo(
    () => ALL_MODULES.filter((m) => m.trackId === selectedTrackId),
    [selectedTrackId]
  );

  const activeModule: CurriculumModule = useMemo(() => {
    return (
      ALL_MODULES.find((m) => m.id === selectedModuleId) ||
      trackModules[0] ||
      ALL_MODULES[0]
    );
  }, [selectedModuleId, trackModules]);

  const activeIndex = useMemo(
    () => trackModules.findIndex((m) => m.id === activeModule.id),
    [trackModules, activeModule.id]
  );
  const prevModule = activeIndex > 0 ? trackModules[activeIndex - 1] : null;
  const nextModule =
    activeIndex >= 0 && activeIndex < trackModules.length - 1
      ? trackModules[activeIndex + 1]
      : null;

  const isDone = completedLessonIds.includes(activeModule.id);
  const isBookmarked = bookmarks.includes(activeModule.id);
  const trackMeta = TRACK_CATALOG.find((t) => t.id === activeModule.trackId);

  const trackCompletedCount = trackModules.filter((m) => completedLessonIds.includes(m.id)).length;
  const trackPercent = trackModules.length
    ? Math.round((trackCompletedCount / trackModules.length) * 100)
    : 0;

  const handleAssignmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setSubmitMsg('Sign in with Google to submit your assignment.');
      return;
    }
    if (assignmentText.trim().length < 15) {
      setSubmitMsg('Please enter at least 15 characters describing your solution.');
      return;
    }
    setSubmitting(true);
    setSubmitMsg(null);
    try {
      await createSubmission({
        userId: user.uid,
        studentName: user.displayName,
        itemType: 'assignment',
        itemId: activeModule.id,
        itemTitle: activeModule.assignment.title,
        codeOrNotes: assignmentText.trim(),
      });
      setAssignmentText('');
      setSubmitMsg('Assignment submitted for Instructor review!');
    } catch (err) {
      setSubmitMsg(err instanceof Error ? err.message : 'Failed to submit assignment.');
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToBlock = (blockId: string) => {
    setActiveSection(blockId);
    const el = document.getElementById(`lesson-block-${blockId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5">
      {/* Track Switcher Tabs (Single-line segmented bar) */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
        {TRACK_CATALOG.map((trk) => {
          const active = selectedTrackId === trk.id;
          return (
            <button
              key={trk.id}
              onClick={() => {
                onSelectTrack(trk.id);
                setSyllabusExpanded(false);
                const first = ALL_MODULES.find((m) => m.trackId === trk.id);
                if (first) onSelectModule(first.id);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {trk.title}
            </button>
          );
        })}
      </div>

      {/* Full-Width Top Module Navigator Bar (Zero Title Truncation + Maximum Lesson Width) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {trackMeta?.title}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-28 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0176D3] transition-all duration-300"
                  style={{ width: `${trackPercent}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {trackCompletedCount}/{trackModules.length} done ({trackPercent}%)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!prevModule}
              onClick={() => prevModule && onSelectModule(prevModule.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={!nextModule}
              onClick={() => nextModule && onSelectModule(nextModule.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setSyllabusExpanded((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                syllabusExpanded
                  ? 'bg-[#0B2241] border-[#0B2241] text-white dark:bg-[#0176D3] dark:border-[#0176D3]'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All Modules ({trackModules.length})</span>
              {syllabusExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {syllabusExpanded ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto pr-1">
            {trackModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = completedLessonIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => {
                    onSelectModule(mod.id);
                    setSyllabusExpanded(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-colors flex items-start gap-2.5 border ${
                    active
                      ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] border-transparent text-white font-semibold shadow-sm'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-sky-300' : 'text-emerald-600'}`} />
                  ) : (
                    <span className={`text-[11px] font-mono tabular-nums shrink-0 mt-0.5 ${active ? 'text-sky-200' : 'text-slate-400'}`}>
                      {String(mod.order).padStart(2, '0')}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="leading-snug">{mod.title}</div>
                    <div className={`text-[10px] mt-0.5 ${active ? 'text-sky-200/90' : 'text-slate-400'}`}>
                      {mod.estimatedMinutes} min · {mod.level}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {trackModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const done = completedLessonIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => onSelectModule(mod.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] border-transparent text-white font-semibold shadow-sm'
                      : 'bg-slate-50/80 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:border-[#0176D3] hover:text-[#0176D3]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-sky-300' : 'text-emerald-600'}`} />
                  ) : (
                    <span className={`text-[11px] font-mono tabular-nums shrink-0 ${active ? 'text-sky-200' : 'text-slate-400'}`}>
                      {String(mod.order).padStart(2, '0')}
                    </span>
                  )}
                  <span>{mod.title}</span>
                </button>
              );
            })}
          </div>
        )}

        {customCourses.length > 0 && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Instructor Courses:</span>
            {customCourses.map((c) => (
              <span key={c.id} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                {c.title}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Full-Width Lesson Canvas Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          {/* Card Header Bar (Matching "Early Validation and Iteration" + "Publish" button) */}
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {activeModule.trackTitle} · Module {activeModule.order} · {activeModule.estimatedMinutes} min · {activeModule.level}
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {activeModule.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleBookmark(activeModule.id)}
                aria-label="Toggle bookmark"
                className={`p-2 rounded-lg border text-xs transition-colors ${
                  isBookmarked
                    ? 'border-[#0176D3] bg-sky-50 dark:bg-sky-950/40 text-[#0176D3]'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
              <button
                onClick={() => onToggleComplete(activeModule.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  isDone
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {isDone ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>

          {/* Relocated Compact Lesson Jump Links & Educational Tools Bar */}
          <div className="px-6 py-3 bg-slate-50/80 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'intro', label: 'Intro', icon: BookOpen },
                { id: 'theory', label: 'Theory & Diagrams', icon: FileText },
                { id: 'syntax', label: 'Syntax', icon: Code2 },
                { id: 'scenario', label: 'Scenario', icon: Briefcase },
                { id: 'mistakes', label: 'Mistakes', icon: AlertCircle },
                { id: 'interview', label: 'Interview', icon: HelpCircle },
                { id: 'assignment', label: 'Task', icon: ClipboardList },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToBlock(item.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B2241] dark:bg-[#0176D3] text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#0176D3]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => onOpenQuiz(activeModule.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#0176D3] text-[11px] font-semibold text-slate-700 dark:text-slate-200"
              >
                <ListChecks className="w-3.5 h-3.5 text-[#0176D3]" />
                <span>100 MCQs</span>
              </button>
              <button
                onClick={() =>
                  onAskAi(
                    `Explain ${activeModule.title} in simple terms with a real-world CRM example.`,
                    '',
                    'explain_concept',
                    'english'
                  )
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#0176D3] text-[11px] font-semibold text-slate-700 dark:text-slate-200"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0176D3]" />
                <span>AI Tutor (EN)</span>
              </button>
              <button
                onClick={() =>
                  onAskAi(
                    `Explain ${activeModule.title} clearly in Hinglish with practical examples.`,
                    '',
                    'explain_concept',
                    'hinglish'
                  )
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#0176D3] text-[11px] font-semibold text-slate-700 dark:text-slate-200"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#0176D3]" />
                <span>Hinglish AI</span>
              </button>
              <button
                onClick={() =>
                  onAskAi(
                    `Ask me 5 interview questions on ${activeModule.title} with model answers.`,
                    '',
                    'interview_prep',
                    'english'
                  )
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#0176D3] text-[11px] font-semibold text-slate-700 dark:text-slate-200"
              >
                <Briefcase className="w-3.5 h-3.5 text-[#0176D3]" />
                <span>Interview Prep</span>
              </button>
            </div>
          </div>

          {/* Structured Lesson Content */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* 1. Introduction & Objectives */}
            <section id="lesson-block-intro" className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                1. Introduction & Learning Objectives
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeModule.introduction}
              </p>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 pt-1">
                {activeModule.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0176D3] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            {/* 2. Detailed Theory, Visual Diagrams & Topic Notes */}
            <section id="lesson-block-theory" className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                2. Detailed Theory, Visual Diagrams & Topic-wise Notes
              </h3>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeModule.theory.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <ModuleDiagram moduleId={activeModule.id} />
              <div className="grid grid-cols-1 gap-4 pt-2">
                {activeModule.topicNotes.map((group, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-3"
                  >
                    <div className="text-xs font-bold uppercase tracking-wide text-[#0176D3]">
                      {group.heading}
                    </div>
                    <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {group.points.map((pt, j) => {
                        const colonIdx = pt.indexOf(':');
                        const hasPrefix = colonIdx > 0 && colonIdx < 48;
                        return (
                          <li key={j} className="leading-relaxed">
                            {hasPrefix ? (
                              <>
                                <strong className="text-slate-900 dark:text-white font-semibold">
                                  {pt.slice(0, colonIdx)}:
                                </strong>
                                {pt.slice(colonIdx + 1)}
                              </>
                            ) : (
                              <>• {pt}</>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            {/* 3. Syntax & Examples */}
            <section id="lesson-block-syntax" className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  3. Syntax & Production Example
                </h3>
                <button
                  onClick={() =>
                    onAskAi(
                      `Explain this ${activeModule.title} example step by step.`,
                      activeModule.syntaxExamples[0]?.code || '',
                      'explain_apex'
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0176D3] hover:underline"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Explain with AI Tutor
                </button>
              </div>
              {activeModule.syntaxExamples.map((syn, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">{syn.title}</div>
                  <pre className="p-4 rounded-xl bg-[#0F172A] text-slate-100 font-mono text-xs leading-6 overflow-x-auto">
                    {syn.code}
                  </pre>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{syn.explanation}</p>
                </div>
              ))}
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            {/* 4. Real-World Scenario & Practical Demo */}
            <section id="lesson-block-scenario" className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                4. Real-World Scenario & Practical Demonstration
              </h3>
              <div className="p-5 rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900 space-y-2.5">
                <div className="text-xs font-bold text-[#0176D3] dark:text-sky-300">
                  Case Study: {activeModule.realWorldScenario.company}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  <strong className="font-semibold">Challenge:</strong> {activeModule.realWorldScenario.challenge}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  <strong className="font-semibold">Solution:</strong> {activeModule.realWorldScenario.solution}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                  Outcome: {activeModule.realWorldScenario.outcome}
                </p>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-2">Practical Walkthrough</div>
                <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-decimal pl-5">
                  {activeModule.practicalDemo.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            {/* 5. Common Mistakes */}
            <section id="lesson-block-mistakes" className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                5. Common Mistakes to Avoid
              </h3>
              <div className="space-y-2">
                {activeModule.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/70 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            {/* 6. Interview Questions */}
            <section id="lesson-block-interview" className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                6. Interview Questions & Model Answers
              </h3>
              <div className="space-y-2.5">
                {activeModule.interviewQuestions.map((iq, idx) => {
                  const expanded = openAnswerIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenAnswerIdx(expanded ? null : idx)}
                        className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800 transition-colors"
                      >
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {iq.question}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500 shrink-0">
                          {iq.level}
                        </span>
                      </button>
                      {expanded && (
                        <div className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                          {iq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            {/* 7. Assignment & Module Assessment */}
            <section id="lesson-block-assignment" className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                7. Assignment & Module Assessment
              </h3>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {activeModule.assignment.title}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {activeModule.assignment.instructions}
                </p>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Expected Deliverable: {activeModule.assignment.expectedDeliverable}
                </div>
              </div>

              <form onSubmit={handleAssignmentSubmit} className="space-y-3">
                <textarea
                  value={assignmentText}
                  onChange={(e) => setAssignmentText(e.target.value)}
                  rows={4}
                  placeholder="Write your solution notes, formula, SOQL, or Apex snippet to submit for instructor review..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0176D3]"
                />
                {submitMsg && (
                  <p className="text-xs text-[#0176D3] dark:text-sky-300 font-medium">{submitMsg}</p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F172A] dark:bg-[#0176D3] text-white hover:opacity-90 transition-opacity"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? 'Submitting...' : 'Submit Assignment'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuiz(activeModule.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <ListChecks className="w-3.5 h-3.5 text-[#0176D3]" />
                    Take 100-MCQ Assessment
                  </button>
                </div>
              </form>
            </section>

            {/* Assessment Coverage Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                <strong className="text-slate-800 dark:text-slate-200">Assessment Coverage:</strong> 100 verified MCQs available for this module (30 Beginner · 40 Intermediate · 30 Advanced).
              </span>
            </div>
          </div>
      </div>
    </div>
  );
};
