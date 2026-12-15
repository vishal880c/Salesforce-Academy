import React, { useMemo, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  HelpCircle,
  Map as MapIcon,
  Play,
  Sparkles,
} from 'lucide-react';
import { ALL_MODULES, TRACK_CATALOG } from '../data/tracks/advancedAndIndex';
import { PRACTICAL_LABS } from '../data/labsAndProjects';
import {
  CertificateRecord,
  QuizAttempt,
  TrackId,
  UserProfile,
} from '../types/academy';

interface ProgressRoadmapViewProps {
  user: UserProfile | null;
  completedLessonIds: string[];
  completedLabIds: string[];
  quizAttempts: QuizAttempt[];
  certificates: CertificateRecord[];
  onOpenModule: (trackId: TrackId, moduleId: string) => void;
  onOpenQuiz: (moduleId: string) => void;
  onToggleComplete: (moduleId: string) => Promise<void>;
  onClaimTrackCert: (trackId: TrackId, trackTitle: string, percent: number) => Promise<void>;
  onSignIn: () => void;
}

type StatusFilter = 'all' | 'pending' | 'completed';

export const ProgressRoadmapView: React.FC<ProgressRoadmapViewProps> = ({
  user,
  completedLessonIds,
  completedLabIds,
  quizAttempts,
  certificates,
  onOpenModule,
  onOpenQuiz,
  onToggleComplete,
  onClaimTrackCert,
  onSignIn,
}) => {
  const [expandedTracks, setExpandedTracks] = useState<Record<TrackId, boolean>>({
    fundamentals: true,
    administrator: true,
    developer: false,
    lwc: false,
    advanced: false,
    prompt_builder: false,
  });
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const totalModules = ALL_MODULES.length;
  const completedCount = completedLessonIds.length;
  const overallPercent = totalModules ? Math.round((completedCount / totalModules) * 100) : 0;

  const { totalMinutes, completedMinutes } = useMemo(() => {
    let total = 0;
    let done = 0;
    ALL_MODULES.forEach((m) => {
      total += m.estimatedMinutes;
      if (completedLessonIds.includes(m.id)) done += m.estimatedMinutes;
    });
    return { totalMinutes: total, completedMinutes: done };
  }, [completedLessonIds]);

  const remainingHours = Math.max(0, Math.round(((totalMinutes - completedMinutes) / 60) * 10) / 10);
  const completedHours = Math.round((completedMinutes / 60) * 10) / 10;

  const nextUpModule = useMemo(
    () => ALL_MODULES.find((m) => !completedLessonIds.includes(m.id)) || ALL_MODULES[0],
    [completedLessonIds]
  );

  const avgQuizScore = quizAttempts.length
    ? Math.round(quizAttempts.reduce((acc, a) => acc + a.score, 0) / quizAttempts.length)
    : 0;

  // SVG Donut ring geometry
  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - overallPercent / 100);

  const toggleTrack = (trackId: TrackId) => {
    setExpandedTracks((prev) => ({ ...prev, [trackId]: !prev[trackId] }));
  };

  const setAllExpanded = (open: boolean) => {
    setExpandedTracks({
      fundamentals: open,
      administrator: open,
      developer: open,
      lwc: open,
      advanced: open,
      prompt_builder: open,
    });
  };

  const jumpToTrackStage = (trackId: TrackId) => {
    setExpandedTracks((prev) => ({ ...prev, [trackId]: true }));
    const el = document.getElementById(`roadmap-stage-${trackId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6">
      {/* Guest Sign-In Reminder */}
      {!user && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
            <Sparkles className="w-4 h-4 text-[#0176D3] shrink-0" />
            <span>
              You can track milestones locally right now, or sign in with Google to save your Progress Roadmap permanently.
            </span>
          </div>
          <button
            onClick={onSignIn}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white shrink-0"
          >
            Sign In to Sync
          </button>
        </div>
      )}

      {/* Hero Visual Summary + SVG Progress Ring */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Circular Progress Gauge */}
            <div className="relative w-28 h-28 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="9"
                  className="text-slate-100 dark:text-slate-800"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  stroke="#0176D3"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {overallPercent}%
                </span>
                <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                  Mastery
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0176D3]">
                <MapIcon className="w-3.5 h-3.5" />
                <span>End-to-End Salesforce Progress Roadmap</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {completedCount} of {totalModules} Modules Completed
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl">
                Track every stage from Salesforce Fundamentals to PD1 Certification and Prompt Builder / Agentforce AI. Click the circle next to any module to mark it done or jump directly into its lesson and quiz.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0176D3]" />
                  <strong>{completedHours}h</strong> studied · <strong>{remainingHours}h</strong> left
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <strong>{completedLabIds.length}/{PRACTICAL_LABS.length}</strong> labs done
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  Avg Quiz: <strong>{quizAttempts.length > 0 ? `${avgQuizScore}%` : '—'}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Next Recommended Step Box */}
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4 lg:w-80 shrink-0 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0176D3]">
              <Compass className="w-3.5 h-3.5" />
              <span>Your Next Milestone</span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
              {nextUpModule.title}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {nextUpModule.trackTitle} · {nextUpModule.estimatedMinutes} min
            </div>
            <button
              onClick={() => onOpenModule(nextUpModule.trackId, nextUpModule.id)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#0B2241] dark:bg-[#0176D3] text-white text-xs font-semibold hover:opacity-95 transition-opacity"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{completedCount === 0 ? 'Start First Module' : 'Continue Next Lesson'}</span>
            </button>
          </div>
        </div>

        {/* Connected Career Pipeline */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
            {TRACK_CATALOG.length}-Stage Career Journey (Click any stage to jump)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            {TRACK_CATALOG.map((trk, idx) => {
              const mods = ALL_MODULES.filter((m) => m.trackId === trk.id);
              const done = mods.filter((m) => completedLessonIds.includes(m.id)).length;
              const pct = mods.length ? Math.round((done / mods.length) * 100) : 0;
              const isStageComplete = pct === 100;
              const isInProgress = done > 0 && pct < 100;

              return (
                <button
                  key={trk.id}
                  onClick={() => jumpToTrackStage(trk.id)}
                  className={`text-left p-3.5 rounded-xl border transition-all relative ${
                    isStageComplete
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                      : isInProgress
                        ? 'bg-sky-50/70 dark:bg-sky-950/20 border-[#0176D3]'
                        : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-[#0176D3]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isStageComplete
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : isInProgress
                            ? 'text-[#0176D3]'
                            : 'text-slate-400'
                      }`}
                    >
                      Stage {idx + 1} · {isStageComplete ? 'Done' : isInProgress ? 'Active' : 'Pending'}
                    </span>
                    <span className="text-xs font-mono font-bold tabular-nums text-slate-800 dark:text-slate-100">
                      {pct}%
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                    {trk.title}
                  </div>
                  <div className="mt-2 h-1.5 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isStageComplete ? 'bg-emerald-600' : 'bg-[#0176D3]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-500 tabular-nums">
                    {done}/{mods.length} modules
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter Bar & Expand Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {(
            [
              { id: 'all', label: `All Modules (${totalModules})` },
              { id: 'pending', label: `Remaining (${totalModules - completedCount})` },
              { id: 'completed', label: `Completed (${completedCount})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => setStatusFilter(f.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                statusFilter === f.id
                  ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setAllExpanded(true)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]"
          >
            Expand All Stages
          </button>
          <button
            onClick={() => setAllExpanded(false)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Connected Vertical Milestone Timeline */}
      <div className="space-y-4">
        {TRACK_CATALOG.map((trk, stageIdx) => {
          const stageModules = ALL_MODULES.filter((m) => m.trackId === trk.id);
          const doneCount = stageModules.filter((m) => completedLessonIds.includes(m.id)).length;
          const pct = stageModules.length ? Math.round((doneCount / stageModules.length) * 100) : 0;
          const stageRemainingMins = stageModules
            .filter((m) => !completedLessonIds.includes(m.id))
            .reduce((acc, m) => acc + m.estimatedMinutes, 0);
          const hasCert = certificates.some((c) => c.trackId === trk.id);
          const isExpanded = expandedTracks[trk.id];
          const resumeMod =
            stageModules.find((m) => !completedLessonIds.includes(m.id)) || stageModules[0];

          const filteredModules = stageModules.filter((m) => {
            const isDone = completedLessonIds.includes(m.id);
            if (statusFilter === 'completed') return isDone;
            if (statusFilter === 'pending') return !isDone;
            return true;
          });

          return (
            <div
              id={`roadmap-stage-${trk.id}`}
              key={trk.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
            >
              {/* Stage Header */}
              <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => toggleTrack(trk.id)}
                  className="flex items-start gap-3.5 text-left flex-1 min-w-[240px]"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      pct === 100
                        ? 'bg-emerald-600 text-white'
                        : doneCount > 0
                          ? 'bg-[#0176D3] text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {pct === 100 ? <Check className="w-5 h-5" /> : `0${stageIdx + 1}`}
                  </div>
                  <div>
                    <div className="flex items-center flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>Stage {stageIdx + 1}</span>
                      <span>·</span>
                      <span>{trk.level}</span>
                      <span>·</span>
                      <span className="tabular-nums">
                        {stageRemainingMins > 0
                          ? `${Math.round((stageRemainingMins / 60) * 10) / 10}h remaining`
                          : 'Stage complete'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-1.5">
                      <span>{trk.title}</span>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      )}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {trk.subtitle}
                    </p>
                  </div>
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-36 hidden sm:block">
                    <div className="flex justify-between text-[11px] tabular-nums mb-1">
                      <span className="text-slate-500">
                        {doneCount}/{stageModules.length} done
                      </span>
                      <span className="font-bold text-[#0176D3]">{pct}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          pct === 100 ? 'bg-emerald-600' : 'bg-[#0176D3]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {pct >= 80 && !hasCert && (
                    <button
                      onClick={() => onClaimTrackCert(trk.id, trk.title, pct)}
                      className="px-3 py-2 text-xs font-semibold rounded-xl border border-emerald-500 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                    >
                      Claim Certificate
                    </button>
                  )}

                  <button
                    onClick={() => onOpenModule(trk.id, resumeMod.id)}
                    className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white shrink-0"
                  >
                    {doneCount === 0 ? 'Start Stage' : pct === 100 ? 'Review Stage' : 'Continue'}
                  </button>
                </div>
              </div>

              {/* Connected Module Timeline Nodes */}
              {isExpanded && (
                <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 px-5 py-4">
                  {filteredModules.length === 0 ? (
                    <div className="text-xs text-slate-500 py-3">
                      No modules match the selected filter in this stage.
                    </div>
                  ) : (
                    <div className="relative pl-6 space-y-2.5 before:content-[''] before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                      {filteredModules.map((mod) => {
                        const isDone = completedLessonIds.includes(mod.id);
                        const isUpNext = mod.id === nextUpModule.id;

                        return (
                          <div
                            key={mod.id}
                            className={`relative rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-3 transition-colors ${
                              isDone
                                ? 'bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-900/70'
                                : isUpNext
                                  ? 'bg-sky-50/80 dark:bg-sky-950/30 border-[#0176D3]'
                                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            {/* Timeline Node Dot / Interactive Check Toggle */}
                            <button
                              type="button"
                              onClick={() => onToggleComplete(mod.id)}
                              title={isDone ? 'Mark as incomplete' : 'Mark as completed'}
                              aria-label={isDone ? `Unmark ${mod.title}` : `Mark ${mod.title} complete`}
                              className={`absolute -left-[25px] w-5 h-5 rounded-full flex items-center justify-center border-2 transition-colors ${
                                isDone
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : isUpNext
                                    ? 'bg-white dark:bg-slate-900 border-[#0176D3] text-[#0176D3]'
                                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-[#0176D3]'
                              }`}
                            >
                              {isDone ? (
                                <Check className="w-3 h-3" />
                              ) : isUpNext ? (
                                <span className="w-2 h-2 rounded-full bg-[#0176D3]" />
                              ) : null}
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center flex-wrap gap-2">
                                <span className="text-[11px] font-mono font-bold text-slate-400 tabular-nums">
                                  {String(mod.order).padStart(2, '0')}
                                </span>
                                <button
                                  onClick={() => onOpenModule(trk.id, mod.id)}
                                  className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-[#0176D3] text-left"
                                >
                                  {mod.title}
                                </button>
                                {isUpNext && !isDone && (
                                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#0176D3] text-white">
                                    You Are Here
                                  </span>
                                )}
                                {isDone && (
                                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                                    Completed
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                {mod.level} · {mod.estimatedMinutes} min · {mod.assessmentTopics[0]}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => onToggleComplete(mod.id)}
                                className={`px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border transition-colors ${
                                  isDone
                                    ? 'border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#0176D3]'
                                }`}
                              >
                                {isDone ? 'Done ✓' : 'Mark Done'}
                              </button>
                              <button
                                onClick={() => onOpenQuiz(mod.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0176D3]"
                              >
                                <HelpCircle className="w-3 h-3 text-[#0176D3]" />
                                Quiz
                              </button>
                              <button
                                onClick={() => onOpenModule(trk.id, mod.id)}
                                className="px-3 py-1.5 text-[11px] font-semibold rounded-lg bg-[#0B2241] dark:bg-[#0176D3] text-white hover:opacity-95"
                              >
                                Open
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
