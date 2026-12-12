import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Plus,
  Search,
  Shield,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { ALL_MODULES } from '../data/tracks/advancedAndIndex';
import { CERTIFICATION_PATHS } from '../data/labsAndProjects';
import { getTotalAcademyQuestionCount } from '../data/questionBank';
import {
  CourseRecord,
  MockExamRecord,
  Question,
  QuestionDifficulty,
  QuestionType,
  QuizAttempt,
  SubmissionRecord,
  UserProfile,
  UserRole,
} from '../types/academy';
import {
  adminUpdateUserAccount,
  deleteCourseRecord,
  deleteCustomQuestion,
  isPermanentAdminEmail,
  PERMANENT_ADMIN_EMAIL,
  reviewSubmission,
  saveCourseRecord,
  saveCustomQuestion,
  saveMockExam,
} from '../services/academyDb';

interface AdminDashboardProps {
  currentUser: UserProfile;
  users: UserProfile[];
  courses: CourseRecord[];
  customQuestions: Question[];
  mockExams: MockExamRecord[];
  quizAttempts: QuizAttempt[];
  submissions: SubmissionRecord[];
  onRefreshData: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  users,
  courses,
  customQuestions,
  mockExams,
  quizAttempts,
  submissions,
  onRefreshData,
}) => {
  const [tab, setTab] = useState<'overview' | 'courses' | 'questions' | 'students' | 'submissions'>('overview');
  const [notice, setNotice] = useState<string | null>(null);

  // Course form state
  const [courseTitle, setCourseTitle] = useState('');
  const [courseTrack, setCourseTrack] = useState('Salesforce Administrator');
  const [courseDesc, setCourseDesc] = useState('');
  const [courseLevel, setCourseLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [courseResource, setCourseResource] = useState('');
  const [coursePublished, setCoursePublished] = useState(true);

  // Question form state
  const [qModuleId, setQModuleId] = useState(ALL_MODULES[0].id);
  const [qDifficulty, setQDifficulty] = useState<QuestionDifficulty>('intermediate');
  const [qType, setQType] = useState<QuestionType>('multiple-choice');
  const [qPrompt, setQPrompt] = useState('');
  const [qOpts, setQOpts] = useState(['', '', '', '']);
  const [qCorrectIdx, setQCorrectIdx] = useState(0);
  const [qExplanation, setQExplanation] = useState('');
  const [bulkJson, setBulkJson] = useState('');

  // Mock Exam form state
  const [examTitle, setExamTitle] = useState('');
  const [examCertId, setExamCertId] = useState(CERTIFICATION_PATHS[0].id);
  const [examDur, setExamDur] = useState(60);
  const [examPass, setExamPass] = useState(70);
  const [examCount, setExamCount] = useState(25);

  // Student search & Submission review state
  const [studentQuery, setStudentQuery] = useState('');
  const [reviewGrades, setReviewGrades] = useState<Record<string, number>>({});
  const [reviewFeedback, setReviewFeedback] = useState<Record<string, string>>({});

  const isSuperAdmin = currentUser.role === 'super_admin';
  const totalStudents = users.filter((u) => u.role === 'student').length;
  const activeStudents = users.filter((u) => u.status === 'active').length;
  const totalMcqs = getTotalAcademyQuestionCount() + customQuestions.length;

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (courseTitle.trim().length < 2 || courseDesc.trim().length < 2) {
      setNotice('Course title and description are required.');
      return;
    }
    try {
      await saveCourseRecord({
        title: courseTitle.trim(),
        track: courseTrack,
        description: courseDesc.trim(),
        level: courseLevel,
        published: coursePublished,
        instructorId: currentUser.uid,
        resourceLinks: courseResource.trim() ? [courseResource.trim()] : [],
        createdBy: currentUser.uid,
      });
      setCourseTitle('');
      setCourseDesc('');
      setCourseResource('');
      setNotice('Course created and saved to Firestore.');
      onRefreshData();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save course.');
    }
  };

  const handleToggleCoursePublish = async (c: CourseRecord) => {
    await saveCourseRecord({ ...c, published: !c.published });
    onRefreshData();
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanOpts = qOpts.map((o) => o.trim()).filter(Boolean);
    if (qPrompt.trim().length < 5 || cleanOpts.length < 2 || qExplanation.trim().length < 5) {
      setNotice('Provide a prompt, at least 2 options, and an explanation.');
      return;
    }
    const mod = ALL_MODULES.find((m) => m.id === qModuleId);
    await saveCustomQuestion({
      moduleId: qModuleId,
      track: mod?.trackTitle || 'Salesforce',
      questionType: qType,
      difficulty: qDifficulty,
      topic: mod?.title || 'General',
      prompt: qPrompt.trim(),
      options: cleanOpts,
      correctIndices: [Math.min(qCorrectIdx, cleanOpts.length - 1)],
      explanation: qExplanation.trim(),
      createdBy: currentUser.uid,
      published: true,
    });
    setQPrompt('');
    setQOpts(['', '', '', '']);
    setQExplanation('');
    setNotice('Custom MCQ added to the Academy Question Bank.');
    onRefreshData();
  };

  const handleBulkImport = async () => {
    try {
      const parsed = JSON.parse(bulkJson);
      if (!Array.isArray(parsed)) throw new Error('JSON must be an array of question objects.');
      const mod = ALL_MODULES.find((m) => m.id === qModuleId);
      let imported = 0;
      for (const item of parsed.slice(0, 20)) {
        if (!item.prompt || !Array.isArray(item.options) || item.options.length < 2) continue;
        await saveCustomQuestion({
          moduleId: item.moduleId || qModuleId,
          track: mod?.trackTitle || 'Salesforce',
          questionType: item.questionType || 'multiple-choice',
          difficulty: item.difficulty || 'intermediate',
          topic: item.topic || mod?.title || 'Imported',
          prompt: String(item.prompt),
          options: item.options.map(String),
          correctIndices: Array.isArray(item.correctIndices) ? item.correctIndices : [Number(item.correctIndex) || 0],
          explanation: String(item.explanation || 'Imported Salesforce Academy MCQ.'),
          createdBy: currentUser.uid,
          published: true,
        });
        imported++;
      }
      setBulkJson('');
      setNotice(`Imported ${imported} question(s) into Firestore.`);
      onRefreshData();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Invalid JSON import format.');
    }
  };

  const handleCreateMockExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (examTitle.trim().length < 2) return;
    await saveMockExam({
      title: examTitle.trim(),
      certId: examCertId,
      durationMinutes: examDur,
      passingScore: examPass,
      questionCount: examCount,
      published: true,
      createdBy: currentUser.uid,
    });
    setExamTitle('');
    setNotice('Mock exam published to Certification Prep.');
    onRefreshData();
  };

  const handleUserRoleChange = async (targetUid: string, role: UserRole) => {
    await adminUpdateUserAccount(targetUid, { role });
    setNotice(`Updated user role to ${role}.`);
    onRefreshData();
  };

  const handleUserStatusToggle = async (u: UserProfile) => {
    const next = u.status === 'active' ? 'suspended' : 'active';
    await adminUpdateUserAccount(u.uid, { status: next });
    setNotice(`User ${u.displayName} is now ${next}.`);
    onRefreshData();
  };

  const handleReviewSubmission = async (sub: SubmissionRecord, status: SubmissionRecord['status']) => {
    await reviewSubmission(sub.id, {
      status,
      grade: reviewGrades[sub.id] ?? (status === 'approved' ? 95 : 70),
      feedback: reviewFeedback[sub.id] ?? (status === 'approved' ? 'Great implementation!' : 'Review comments added.'),
      reviewedBy: currentUser.displayName,
    });
    setNotice(`Submission "${sub.itemTitle}" marked as ${status}.`);
    onRefreshData();
  };

  const filteredUsers = users.filter(
    (u) =>
      u.displayName.toLowerCase().includes(studentQuery.toLowerCase()) ||
      u.role.toLowerCase().includes(studentQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Permanent Super Admin Identity Strip */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#0B2241] text-white flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {isSuperAdmin ? 'Permanent Super Admin Console' : 'Instructor Console'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Signed in as <strong className="text-slate-900 dark:text-slate-200">{currentUser.email || currentUser.displayName}</strong> · Permanent Admin Email: <strong className="text-[#0176D3]">{PERMANENT_ADMIN_EMAIL}</strong>
            </div>
          </div>
        </div>
        <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {isPermanentAdminEmail(currentUser.email) ? 'Permanent Admin Verified' : currentUser.role.replace('_', ' ')}
        </div>
      </div>

      {/* Real Platform Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Registered Accounts', value: users.length, sub: `${totalStudents} Students`, icon: Users },
          { label: 'Active Accounts', value: activeStudents, sub: 'Verified profiles', icon: CheckCircle2 },
          { label: 'Total Courses', value: 5 + courses.length, sub: `${ALL_MODULES.length} core modules`, icon: BookOpen },
          { label: 'Total MCQs', value: totalMcqs.toLocaleString(), sub: `${customQuestions.length} custom`, icon: HelpCircle },
          { label: 'Quiz & Lab Activity', value: quizAttempts.length + submissions.length, sub: `${submissions.length} submissions`, icon: ClipboardCheck },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{kpi.label}</span>
                <Icon className="w-4 h-4 text-[#0176D3]" />
              </div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-1.5 tabular-nums">
                {kpi.value}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50 dark:bg-sky-950/30 text-xs text-sky-900 dark:text-sky-200 flex items-center justify-between">
          <span>{notice}</span>
          <button onClick={() => setNotice(null)} className="font-semibold underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl w-fit">
        {(
          [
            { id: 'overview', label: 'Analytics Overview' },
            { id: 'courses', label: `Course Management (${courses.length})` },
            { id: 'questions', label: `Question & Exam Mgmt (${customQuestions.length})` },
            { id: 'students', label: `Users & Instructors (${users.length})` },
            { id: 'submissions', label: `Review Submissions (${submissions.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              tab === t.id
                ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Quiz Attempts</h3>
            {quizAttempts.length === 0 ? (
              <p className="text-xs text-slate-500">No student quiz attempts recorded yet.</p>
            ) : (
              <div className="space-y-2">
                {quizAttempts.slice(0, 8).map((qa) => (
                  <div key={qa.id} className="flex items-center justify-between text-xs py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{qa.examTitle}</span>
                    <span className="font-mono font-bold tabular-nums text-[#0176D3]">{qa.score}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Role Distribution</h3>
            <div className="space-y-3 text-xs">
              {(['student', 'instructor', 'super_admin'] as UserRole[]).map((roleName) => {
                const count = users.filter((u) => u.role === roleName).length;
                const pct = users.length ? Math.round((count / users.length) * 100) : 0;
                return (
                  <div key={roleName} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="capitalize font-medium">{roleName.replace('_', ' ')}</span>
                      <span className="font-mono tabular-nums">{count} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#0176D3]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
          <form onSubmit={handleCreateCourse} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-[#0176D3]" />
              Create Custom Course
            </h3>
            <input
              type="text"
              required
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              placeholder="Course title (e.g., CPQ Billing Mastery)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            />
            <select
              value={courseTrack}
              onChange={(e) => setCourseTrack(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            >
              <option>Salesforce Fundamentals</option>
              <option>Salesforce Administrator</option>
              <option>Salesforce Developer</option>
              <option>Lightning Web Components</option>
              <option>Advanced Salesforce</option>
            </select>
            <select
              value={courseLevel}
              onChange={(e) => setCourseLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <textarea
              required
              rows={3}
              value={courseDesc}
              onChange={(e) => setCourseDesc(e.target.value)}
              placeholder="Course description..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            />
            <input
              type="text"
              value={courseResource}
              onChange={(e) => setCourseResource(e.target.value)}
              placeholder="PDF / Learning Resource URL (optional)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            />
            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={coursePublished}
                onChange={(e) => setCoursePublished(e.target.checked)}
              />
              Publish immediately to students
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0F172A] dark:bg-[#0176D3] text-white text-xs font-semibold"
            >
              Create Course
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
            {courses.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No custom Firestore courses created yet (all 73 core curriculum modules are active).
              </div>
            ) : (
              courses.map((c) => (
                <div key={c.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500">
                      {c.track} · {c.level} · {c.published ? 'Published' : 'Draft'}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{c.title}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">{c.description}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleCoursePublish(c)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700"
                    >
                      {c.published ? 'Unpublish' : 'Publish'}
                    </button>
                    {isSuperAdmin && (
                      <button
                        onClick={async () => {
                          await deleteCourseRecord(c.id);
                          onRefreshData();
                        }}
                        aria-label="Delete course"
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'questions' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-6">
            <form onSubmit={handleCreateQuestion} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create MCQ Question</h3>
              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={qModuleId}
                  onChange={(e) => setQModuleId(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                >
                  {ALL_MODULES.map((m) => (
                    <option key={m.id} value={m.id}>{m.title}</option>
                  ))}
                </select>
                <select
                  value={qDifficulty}
                  onChange={(e) => setQDifficulty(e.target.value as QuestionDifficulty)}
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <select
                value={qType}
                onChange={(e) => setQType(e.target.value as QuestionType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              >
                <option value="multiple-choice">Multiple Choice</option>
                <option value="scenario">Scenario-Based</option>
                <option value="debugging">Debugging</option>
                <option value="coding">Coding</option>
              </select>
              <textarea
                required
                rows={2}
                value={qPrompt}
                onChange={(e) => setQPrompt(e.target.value)}
                placeholder="Question prompt..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              {qOpts.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctOpt"
                    checked={qCorrectIdx === idx}
                    onChange={() => setQCorrectIdx(idx)}
                  />
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const next = [...qOpts];
                      next[idx] = e.target.value;
                      setQOpts(next);
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                </div>
              ))}
              <textarea
                required
                rows={2}
                value={qExplanation}
                onChange={(e) => setQExplanation(e.target.value)}
                placeholder="Detailed explanation..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#0F172A] dark:bg-[#0176D3] text-white text-xs font-semibold">
                Save Question
              </button>
            </form>

            {/* Bulk JSON Import */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Upload className="w-4 h-4 text-[#0176D3]" />
                Bulk Import Questions (JSON Array)
              </h3>
              <textarea
                rows={4}
                value={bulkJson}
                onChange={(e) => setBulkJson(e.target.value)}
                placeholder='[{"prompt":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]'
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
              />
              <button
                onClick={handleBulkImport}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700"
              >
                Import JSON Questions
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {/* Create Mock Exam */}
            <form onSubmit={handleCreateMockExam} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create Mock Exam</h3>
              <input
                type="text"
                required
                value={examTitle}
                onChange={(e) => setExamTitle(e.target.value)}
                placeholder="Mock Exam Title (e.g., PD1 Final Timed Mock)"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
              <select
                value={examCertId}
                onChange={(e) => setExamCertId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              >
                {CERTIFICATION_PATHS.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] text-slate-500">Mins</label>
                  <input
                    type="number"
                    value={examDur}
                    onChange={(e) => setExamDur(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-500">Pass %</label>
                  <input
                    type="number"
                    value={examPass}
                    onChange={(e) => setExamPass(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-500">Questions</label>
                  <input
                    type="number"
                    value={examCount}
                    onChange={(e) => setExamCount(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#0176D3] text-white text-xs font-semibold">
                Publish Mock Exam ({mockExams.length} active)
              </button>
            </form>

            {/* Custom Questions List */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Custom Questions ({customQuestions.length})
              </h3>
              {customQuestions.length === 0 ? (
                <p className="text-xs text-slate-500">No custom instructor questions added yet.</p>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {customQuestions.map((cq) => (
                    <div key={cq.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2 text-xs">
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">{cq.prompt}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {cq.topic} · {cq.difficulty}
                        </div>
                      </div>
                      <button
                        onClick={async () => {
                          await deleteCustomQuestion(cq.id);
                          onRefreshData();
                        }}
                        className="p-1.5 text-red-500"
                        aria-label="Delete custom question"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={studentQuery}
              onChange={(e) => setStudentQuery(e.target.value)}
              placeholder="Search users by name or role..."
              className="flex-1 bg-transparent text-xs focus:outline-none"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-5 py-3 font-semibold">User</th>
                  <th className="px-5 py-3 font-semibold">Role</th>
                  <th className="px-5 py-3 font-semibold">Progress</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  {isSuperAdmin && <th className="px-5 py-3 font-semibold">Admin Controls</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredUsers.map((u) => {
                  const isCurrentPermanentAdmin =
                    u.uid === currentUser.uid && isPermanentAdminEmail(currentUser.email);
                  return (
                    <tr key={u.uid}>
                      <td className="px-5 py-3 font-semibold text-slate-900 dark:text-white">
                        {u.displayName}
                        {isCurrentPermanentAdmin && (
                          <span className="ml-2 text-[11px] font-medium text-[#0176D3]">
                            ({currentUser.email})
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 capitalize">
                        {isCurrentPermanentAdmin ? 'Permanent Super Admin' : u.role.replace('_', ' ')}
                      </td>
                      <td className="px-5 py-3 font-mono tabular-nums">
                        {u.completedLessonIds?.length ?? 0} lessons · {u.completedLabIds?.length ?? 0} labs
                      </td>
                      <td className="px-5 py-3 capitalize">{u.status}</td>
                      {isSuperAdmin && (
                        <td className="px-5 py-3 flex items-center gap-2">
                          {isCurrentPermanentAdmin ? (
                            <span className="text-[11px] font-semibold text-slate-500">
                              Permanent Admin (Protected)
                            </span>
                          ) : (
                            <>
                              <select
                                value={u.role}
                                onChange={(e) => handleUserRoleChange(u.uid, e.target.value as UserRole)}
                                aria-label={`Change role for ${u.displayName}`}
                                className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
                              >
                                <option value="student">Student</option>
                                <option value="instructor">Instructor</option>
                                <option value="super_admin">Super Admin</option>
                              </select>
                              <button
                                onClick={() => handleUserStatusToggle(u)}
                                className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px]"
                              >
                                {u.status === 'active' ? 'Suspend' : 'Activate'}
                              </button>
                            </>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'submissions' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
          {submissions.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              <Shield className="w-6 h-6 mx-auto mb-2 opacity-50" />
              No student submissions queued for review yet.
            </div>
          ) : (
            submissions.map((sub) => (
              <div key={sub.id} className="p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-500">
                      {sub.studentName} · {sub.itemType} · Status: <strong>{sub.status}</strong>
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{sub.itemTitle}</div>
                  </div>
                  {sub.grade > 0 && (
                    <span className="text-xs font-mono font-bold text-emerald-600">
                      Graded: {sub.grade}/100
                    </span>
                  )}
                </div>
                <pre className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs overflow-x-auto">
                  {sub.codeOrNotes}
                </pre>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Grade (0-100)"
                    value={reviewGrades[sub.id] ?? (sub.grade || 90)}
                    onChange={(e) => setReviewGrades((prev) => ({ ...prev, [sub.id]: Number(e.target.value) }))}
                    className="w-28 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono"
                  />
                  <input
                    type="text"
                    placeholder="Instructor feedback..."
                    value={reviewFeedback[sub.id] ?? sub.feedback}
                    onChange={(e) => setReviewFeedback((prev) => ({ ...prev, [sub.id]: e.target.value }))}
                    className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                  <button
                    onClick={() => handleReviewSubmission(sub, 'approved')}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReviewSubmission(sub, 'needs_revision')}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 text-white"
                  >
                    Request Revision
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
