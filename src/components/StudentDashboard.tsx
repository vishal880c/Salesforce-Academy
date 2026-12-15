import React, { useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Compass,
  Flame,
  LogIn,
  Map as MapIcon,
  Target,
  TrendingUp,
} from 'lucide-react';
import { ALL_MODULES, TRACK_CATALOG } from '../data/tracks/advancedAndIndex';
import { PRACTICAL_LABS } from '../data/labsAndProjects';
import {
  CertificateRecord,
  QuizAttempt,
  SubmissionRecord,
  TrackId,
  UserProfile,
} from '../types/academy';
import { issueCertificate, updateUserProgressFields } from '../services/academyDb';
import { ProgressRoadmapView } from './ProgressRoadmapView';

export type StudentSectionMode = 'dashboard' | 'roadmap' | 'progress';

interface StudentDashboardProps {
  section?: StudentSectionMode;
  user: UserProfile | null;
  completedLessonIds: string[];
  completedLabIds: string[];
  bookmarks: string[];
  quizAttempts: QuizAttempt[];
  submissions: SubmissionRecord[];
  certificates: CertificateRecord[];
  onOpenModule: (trackId: TrackId, moduleId: string) => void;
  onOpenQuiz: (moduleId: string) => void;
  onToggleComplete: (moduleId: string) => Promise<void>;
  onOpenRoadmap?: () => void;
  onRefreshData: () => void;
  onSignIn: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  section = 'dashboard',
  user,
  completedLessonIds,
  completedLabIds,
  bookmarks,
  quizAttempts,
  submissions,
  certificates,
  onOpenModule,
  onOpenQuiz,
  onToggleComplete,
  onOpenRoadmap,
  onRefreshData,
  onSignIn,
}) => {
  const [goalMinutes, setGoalMinutes] = useState(user?.dailyGoalMinutes ?? 45);
  const [savingGoal, setSavingGoal] = useState(false);
  const [goalSaved, setGoalSaved] = useState(false);
  const [progressTab, setProgressTab] = useState<'tracks' | 'quizzes' | 'assignments' | 'bookmarks' | 'certificates'>('tracks');

  const completedCount = completedLessonIds.length;
  const totalModules = ALL_MODULES.length;
  const overallPercent = Math.round((completedCount / totalModules) * 100);
  const avgQuizScore = quizAttempts.length
    ? Math.round(quizAttempts.reduce((acc, a) => acc + a.score, 0) / quizAttempts.length)
    : 0;

  const handleSaveGoal = async () => {
    if (!user) {
      onSignIn();
      return;
    }
    setSavingGoal(true);
    setGoalSaved(false);
    try {
      await updateUserProgressFields(user.uid, { dailyGoalMinutes: goalMinutes });
      setGoalSaved(true);
      onRefreshData();
    } finally {
      setSavingGoal(false);
    }
  };

  const handleClaimTrackCert = async (trackId: TrackId, trackTitle: string, percent: number) => {
    if (!user) {
      onSignIn();
      return;
    }
    await issueCertificate({
      userId: user.uid,
      studentName: user.displayName,
      trackId,
      trackTitle,
      scorePercent: percent,
    });
    onRefreshData();
  };

  const bookmarkedModules = ALL_MODULES.filter((m) => bookmarks.includes(m.id));
  const nextResumeModule =
    ALL_MODULES.find((m) => !completedLessonIds.includes(m.id)) || ALL_MODULES[0];

  const signInBanner = !user ? (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-[#0176D3] shrink-0" />
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Sign in with Google to sync your Salesforce Academy progress
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Save completed modules, assessment scores, lab submissions, and certificates across devices.
          </div>
        </div>
      </div>
      <button
        onClick={onSignIn}
        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white shrink-0"
      >
        <LogIn className="w-3.5 h-3.5" />
        Sign In with Google
      </button>
    </div>
  ) : null;

  // --- VIEW 1: PROGRESS ROADMAP ---
  if (section === 'roadmap') {
    return (
      <ProgressRoadmapView
        user={user}
        completedLessonIds={completedLessonIds}
        completedLabIds={completedLabIds}
        quizAttempts={quizAttempts}
        certificates={certificates}
        onOpenModule={onOpenModule}
        onOpenQuiz={onOpenQuiz}
        onToggleComplete={onToggleComplete}
        onClaimTrackCert={handleClaimTrackCert}
        onSignIn={onSignIn}
      />
    );
  }

  // --- VIEW 2: MY PROGRESS ---
  if (section === 'progress') {
    return (
      <div className="space-y-6">
        {signInBanner}

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Lessons Completed</span>
              <TrendingUp className="w-4 h-4 text-[#0176D3]" />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
              {completedCount} / {totalModules}
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">{overallPercent}% overall curriculum</div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Practical Labs</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
              {completedLabIds.length} / {PRACTICAL_LABS.length}
            </div>
            <div className="text-xs text-slate-500 mt-1">Hands-on labs verified</div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Quiz Average</span>
              <Award className="w-4 h-4 text-[#0176D3]" />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
              {quizAttempts.length > 0 ? `${avgQuizScore}%` : '—'}
            </div>
            <div className="text-xs text-slate-500 mt-1 tabular-nums">{quizAttempts.length} quiz attempt(s)</div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Certificates Earned</span>
              <ClipboardList className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
              {certificates.length}
            </div>
            <div className="text-xs text-slate-500 mt-1">{bookmarkedModules.length} bookmarked lessons</div>
          </div>
        </div>

        {/* Progress Sub-tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
          {(
            [
              { id: 'tracks', label: 'Track Breakdown' },
              { id: 'quizzes', label: `Quiz History (${quizAttempts.length})` },
              { id: 'assignments', label: `Submissions (${submissions.length})` },
              { id: 'bookmarks', label: `Bookmarks (${bookmarkedModules.length})` },
              { id: 'certificates', label: `Certificates (${certificates.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setProgressTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                progressTab === tab.id
                  ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {progressTab === 'tracks' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Track Completion Breakdown</h3>
            <div className="space-y-4">
              {TRACK_CATALOG.map((trk) => {
                const trkModules = ALL_MODULES.filter((m) => m.trackId === trk.id);
                const done = trkModules.filter((m) => completedLessonIds.includes(m.id)).length;
                const pct = Math.round((done / trkModules.length) * 100);
                const hasCert = certificates.some((c) => c.trackId === trk.id);
                const nextMod = trkModules.find((m) => !completedLessonIds.includes(m.id)) || trkModules[0];

                return (
                  <div key={trk.id} className="space-y-2 pb-4 border-b last:border-b-0 border-slate-100 dark:border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{trk.title}</div>
                        <div className="text-xs text-slate-500">
                          {done} of {trkModules.length} modules completed · {trk.level}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold tabular-nums text-[#0176D3]">{pct}%</span>
                        {pct >= 80 && !hasCert && (
                          <button
                            onClick={() => handleClaimTrackCert(trk.id, trk.title, pct)}
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-emerald-500 text-emerald-700 dark:text-emerald-300"
                          >
                            Claim Cert
                          </button>
                        )}
                        <button
                          onClick={() => onOpenModule(trk.id, nextMod.id)}
                          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0B2241] dark:bg-[#0176D3] text-white"
                        >
                          {done === 0 ? 'Start' : 'Resume'}
                        </button>
                      </div>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#0176D3] transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {progressTab === 'quizzes' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            {quizAttempts.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No quiz or mock exam attempts yet. Open Question Bank to take an assessment!
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <th className="px-5 py-3 font-semibold">Assessment</th>
                    <th className="px-5 py-3 font-semibold">Difficulty</th>
                    <th className="px-5 py-3 font-semibold">Correct</th>
                    <th className="px-5 py-3 font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {quizAttempts.map((a) => (
                    <tr key={a.id}>
                      <td className="px-5 py-3 font-medium text-slate-900 dark:text-white">{a.examTitle}</td>
                      <td className="px-5 py-3 text-slate-500 capitalize">{a.difficulty}</td>
                      <td className="px-5 py-3 font-mono tabular-nums">
                        {a.correctCount}/{a.totalQuestions}
                      </td>
                      <td className="px-5 py-3 font-mono font-bold tabular-nums text-[#0176D3]">{a.score}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {progressTab === 'assignments' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
            {submissions.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No lab, assignment, or project submissions yet.
              </div>
            ) : (
              submissions.map((sub) => (
                <div key={sub.id} className="p-5 flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="text-xs text-slate-500 uppercase">
                      {sub.itemType} · Status: <strong className="text-slate-900 dark:text-white">{sub.status}</strong>
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{sub.itemTitle}</div>
                    <pre className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl overflow-x-auto">
                      {sub.codeOrNotes}
                    </pre>
                    {sub.feedback && (
                      <div className="text-xs text-[#0176D3] dark:text-sky-300 pt-1">
                        Instructor Feedback: {sub.feedback}
                      </div>
                    )}
                  </div>
                  {sub.grade > 0 && (
                    <div className="text-right">
                      <div className="text-lg font-bold font-mono tabular-nums text-emerald-600">
                        {sub.grade}/100
                      </div>
                      <div className="text-[11px] text-slate-400">Grade</div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {progressTab === 'bookmarks' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
            {bookmarkedModules.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                <Bookmark className="w-6 h-6 mx-auto mb-2 opacity-50" />
                No bookmarked lessons yet. Click the bookmark icon inside any lesson to save it here.
              </div>
            ) : (
              bookmarkedModules.map((mod) => (
                <div key={mod.id} className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500">{mod.trackTitle}</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{mod.title}</div>
                  </div>
                  <button
                    onClick={() => onOpenModule(mod.trackId, mod.id)}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F172A] dark:bg-[#0176D3] text-white"
                  >
                    Open Lesson
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {progressTab === 'certificates' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificates.length === 0 ? (
              <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-500">
                <ClipboardList className="w-6 h-6 mx-auto mb-2 opacity-50" />
                Score 80%+ on any module/certification assessment or complete 80%+ of a track to earn a Salesforce Academy Certificate.
              </div>
            ) : (
              certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white dark:bg-slate-900 border-2 border-[#0176D3]/30 rounded-2xl p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0176D3] uppercase tracking-wider">
                      Salesforce Academy Certificate
                    </span>
                    <Award className="w-6 h-6 text-[#0176D3]" />
                  </div>
                  <div className="text-lg font-bold text-slate-900 dark:text-white">{cert.trackTitle}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    Awarded to <strong>{cert.studentName}</strong> · Verified Score:{' '}
                    <strong className="font-mono tabular-nums">{cert.scorePercent}%</strong>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">Credential ID: {cert.id}</div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  }

  // --- VIEW 3: DASHBOARD (Overview) ---
  return (
    <div className="space-y-6">
      {signInBanner}

      {/* Real KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Course Completion</span>
            <TrendingUp className="w-4 h-4 text-[#0176D3]" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {overallPercent}%
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            {completedCount} of {totalModules} modules completed
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Practical Labs</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {completedLabIds.length} / {PRACTICAL_LABS.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">Interactive labs verified</div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Avg Assessment Score</span>
            <Award className="w-4 h-4 text-[#0176D3]" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {quizAttempts.length > 0 ? `${avgQuizScore}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 mt-1 tabular-nums">
            {quizAttempts.length} attempt(s) recorded
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Learning Streak</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
            {user ? `${user.streakCount} day${user.streakCount === 1 ? '' : 's'}` : '1 day'}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {user ? `Active on ${user.lastActiveDate}` : 'Local session active'}
          </div>
        </div>
      </div>

      {/* Continue Next Lesson + Daily Goal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-[#0176D3] mt-0.5 shrink-0" />
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Recommended Next · {nextResumeModule.trackTitle}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                {nextResumeModule.title}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {nextResumeModule.level} · {nextResumeModule.estimatedMinutes} mins
              </div>
            </div>
          </div>
          <button
            onClick={() => onOpenModule(nextResumeModule.trackId, nextResumeModule.id)}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white shrink-0"
          >
            Open Lesson
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Target className="w-5 h-5 text-[#0176D3] shrink-0" />
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Daily Learning Goal</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Study minutes per day
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={10}
              max={360}
              step={5}
              value={goalMinutes}
              onChange={(e) => setGoalMinutes(Number(e.target.value))}
              aria-label="Daily goal minutes"
              className="w-20 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono tabular-nums"
            />
            <span className="text-xs text-slate-500">min</span>
            <button
              onClick={handleSaveGoal}
              disabled={savingGoal}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#0F172A] dark:bg-[#0176D3] text-white"
            >
              {savingGoal ? 'Saving...' : goalSaved ? 'Saved' : 'Update'}
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Progress Roadmap Strip on Dashboard */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0176D3]/10 text-[#0176D3] flex items-center justify-center shrink-0">
              <MapIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Your Progress Roadmap ({overallPercent}% Complete)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {TRACK_CATALOG.length} career stages from Fundamentals to PD1 & Prompt Builder AI — {completedCount} of {totalModules} modules completed
              </p>
            </div>
          </div>
          {onOpenRoadmap && (
            <button
              onClick={onOpenRoadmap}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white hover:opacity-95"
            >
              <span>Open Full Progress Roadmap</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5">
          {TRACK_CATALOG.map((trk, idx) => {
            const trkMods = ALL_MODULES.filter((m) => m.trackId === trk.id);
            const done = trkMods.filter((m) => completedLessonIds.includes(m.id)).length;
            const pct = trkMods.length ? Math.round((done / trkMods.length) * 100) : 0;
            const stageComplete = pct === 100;
            return (
              <button
                key={trk.id}
                onClick={onOpenRoadmap}
                className={`text-left p-3 rounded-xl border transition-colors ${
                  stageComplete
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                    : done > 0
                      ? 'bg-sky-50/60 dark:bg-sky-950/20 border-[#0176D3]'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-[#0176D3]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className={stageComplete ? 'text-emerald-700 dark:text-emerald-300' : 'text-[#0176D3]'}>
                    Stage {idx + 1}
                  </span>
                  <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">{pct}%</span>
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white mt-1 truncate">
                  {trk.title}
                </div>
                <div className="mt-2 h-1.5 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${stageComplete ? 'bg-emerald-600' : 'bg-[#0176D3]'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Track Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TRACK_CATALOG.map((trk) => {
          const trkModules = ALL_MODULES.filter((m) => m.trackId === trk.id);
          const done = trkModules.filter((m) => completedLessonIds.includes(m.id)).length;
          const pct = Math.round((done / trkModules.length) * 100);
          const nextMod = trkModules.find((m) => !completedLessonIds.includes(m.id)) || trkModules[0];
          const hasCert = certificates.some((c) => c.trackId === trk.id);

          return (
            <div
              key={trk.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {trk.level} · {trk.moduleCount} Modules
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{trk.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {trk.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs tabular-nums mb-1.5">
                    <span className="text-slate-500">{done}/{trkModules.length} done</span>
                    <span className="font-semibold text-[#0176D3]">{pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#0176D3] transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenModule(trk.id, nextMod.id)}
                    className="flex-1 py-2 text-xs font-semibold rounded-xl bg-[#0F172A] dark:bg-[#0176D3] text-white"
                  >
                    {done === 0 ? 'Start Track' : pct === 100 ? 'Review Track' : 'Continue Learning'}
                  </button>
                  {pct >= 80 && !hasCert && (
                    <button
                      onClick={() => handleClaimTrackCert(trk.id, trk.title, pct)}
                      className="px-3 py-2 text-xs font-semibold rounded-xl border border-emerald-500 text-emerald-700 dark:text-emerald-300"
                    >
                      Claim Cert
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
