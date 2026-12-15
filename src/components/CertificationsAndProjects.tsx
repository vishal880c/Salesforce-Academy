import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Edit3,
  FolderGit2,
  Play,
  Save,
  Send,
} from 'lucide-react';
import { CERTIFICATION_PATHS, GUIDED_PROJECTS } from '../data/labsAndProjects';
import { getCertificationMockQuestions } from '../data/questionBank';
import {
  CertConfigOverride,
  CertificationPath,
  GuidedProject,
  MockExamRecord,
  Question,
  UserProfile,
} from '../types/academy';
import { createSubmission, issueCertificate, saveCertConfigOverride, saveQuizAttempt } from '../services/academyDb';

interface CertificationsViewProps {
  user: UserProfile | null;
  certConfigs: CertConfigOverride[];
  mockExams: MockExamRecord[];
  onRefreshData: () => void;
}

export const CertificationsView: React.FC<CertificationsViewProps> = ({
  user,
  certConfigs,
  mockExams,
  onRefreshData,
}) => {
  const [selectedCert, setSelectedCert] = useState<CertificationPath>(CERTIFICATION_PATHS[0]);
  const [editing, setEditing] = useState(false);
  const [editPass, setEditPass] = useState(selectedCert.passingScore);
  const [editDur, setEditDur] = useState(selectedCert.durationMinutes);
  const [editSummary, setEditSummary] = useState('');
  const [savingCfg, setSavingCfg] = useState(false);

  // Mock Exam Runner state
  const [mockQuestions, setMockQuestions] = useState<Question[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedScore, setSubmittedScore] = useState<{ score: number; passed: boolean } | null>(null);

  const isAdmin = user?.role === 'super_admin';
  const override = certConfigs.find((c) => c.id === selectedCert.id);
  const activePass = override?.passingScore ?? selectedCert.passingScore;
  const activeDur = override?.durationMinutes ?? selectedCert.durationMinutes;

  const startEditCert = () => {
    setEditPass(activePass);
    setEditDur(activeDur);
    setEditSummary(
      override?.sectionsSummary ||
        selectedCert.sections.map((s) => `${s.name}: ${s.weightPercent}%`).join('\n')
    );
    setEditing(true);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setSavingCfg(true);
    try {
      await saveCertConfigOverride({
        id: selectedCert.id,
        title: selectedCert.title,
        passingScore: editPass,
        durationMinutes: editDur,
        sectionsSummary: editSummary,
        active: true,
        updatedBy: user.uid,
      });
      setEditing(false);
      onRefreshData();
    } finally {
      setSavingCfg(false);
    }
  };

  const launchMockExam = (count = 20) => {
    const qs = getCertificationMockQuestions(selectedCert.relatedModuleIds, count);
    setMockQuestions(qs);
    setAnswers({});
    setSubmittedScore(null);
  };

  const submitMockExam = async () => {
    if (!mockQuestions) return;
    let correct = 0;
    mockQuestions.forEach((q) => {
      if (q.correctIndices.includes(answers[q.id] ?? -1)) correct++;
    });
    const score = Math.round((correct / Math.max(1, mockQuestions.length)) * 100);
    const passed = score >= activePass;
    setSubmittedScore({ score, passed });
    if (user) {
      await saveQuizAttempt({
        userId: user.uid,
        moduleId: selectedCert.id,
        examTitle: `${selectedCert.title} Mock Exam`,
        score,
        totalQuestions: mockQuestions.length,
        correctCount: correct,
        difficulty: 'certification',
        durationSeconds: 900,
      });
      if (passed) {
        await issueCertificate({
          userId: user.uid,
          studentName: user.displayName,
          trackId: selectedCert.id,
          trackTitle: `${selectedCert.title} Prep`,
          scorePercent: score,
        });
      }
      onRefreshData();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-6 items-start">
      {/* Certification List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-1">
        <div className="px-3 py-2 text-xs font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800">
          10 Official Certification Paths
        </div>
        {CERTIFICATION_PATHS.map((cert) => {
          const active = cert.id === selectedCert.id;
          return (
            <button
              key={cert.id}
              onClick={() => {
                setSelectedCert(cert);
                setMockQuestions(null);
                setEditing(false);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors ${
                active
                  ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="text-xs font-semibold">{cert.title}</div>
              <div className={`text-[11px] ${active ? 'text-sky-200' : 'text-slate-500'}`}>
                {cert.code} · Pass {certConfigs.find((c) => c.id === cert.id)?.passingScore ?? cert.passingScore}%
              </div>
            </button>
          );
        })}
      </div>

      {/* Certification Detail & Mock Exam Canvas */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {selectedCert.code} · {selectedCert.audience}
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {selectedCert.title}
            </h2>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1 tabular-nums">
              Passing Score: <strong>{activePass}%</strong> · Duration: <strong>{activeDur} mins</strong> · {selectedCert.questionCount} Exam Questions
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={startEditCert}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Exam Guide
              </button>
            )}
            <button
              onClick={() => launchMockExam(20)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F172A] dark:bg-[#0176D3] text-white"
            >
              <Play className="w-3.5 h-3.5" />
              Start Mock Exam
            </button>
          </div>
        </div>

        {editing && isAdmin && (
          <form onSubmit={handleSaveConfig} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              Admin Override: Update Exam Weights & Passing Score
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-slate-500">Passing Score (%)</label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  value={editPass}
                  onChange={(e) => setEditPass(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-500">Duration (Minutes)</label>
                <input
                  type="number"
                  min={15}
                  max={300}
                  value={editDur}
                  onChange={(e) => setEditDur(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] text-slate-500">Official Exam Weight Notes</label>
              <textarea
                rows={4}
                value={editSummary}
                onChange={(e) => setEditSummary(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingCfg}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#0176D3] text-white"
              >
                <Save className="w-3.5 h-3.5" />
                Save Changes
              </button>
            </div>
          </form>
        )}

        {/* Exam Sections Weight Breakdown */}
        {!mockQuestions ? (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Official Exam Blueprint & Section Weights
            </h3>
            {override?.sectionsSummary && (
              <pre className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 text-xs font-mono text-sky-900 dark:text-sky-200 whitespace-pre-wrap">
                Admin Updated Weights:\n{override.sectionsSummary}
              </pre>
            )}
            <div className="space-y-3">
              {selectedCert.sections.map((sec, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
                    <span>{sec.name}</span>
                    <span className="font-mono tabular-nums text-[#0176D3]">{sec.weightPercent}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#0176D3]" style={{ width: `${sec.weightPercent * 2}%` }} />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Key Topics: {sec.keyTopics.join(' · ')}
                  </div>
                </div>
              ))}
            </div>

            {mockExams.filter((m) => m.certId === selectedCert.id).length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Instructor-Published Mock Exams</h4>
                {mockExams
                  .filter((m) => m.certId === selectedCert.id)
                  .map((exam) => (
                    <div
                      key={exam.id}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                    >
                      <div className="text-xs">
                        <div className="font-semibold text-slate-900 dark:text-white">{exam.title}</div>
                        <div className="text-slate-500 tabular-nums">
                          {exam.questionCount} questions · {exam.durationMinutes} mins · Pass {exam.passingScore}%
                        </div>
                      </div>
                      <button
                        onClick={() => launchMockExam(Math.min(30, exam.questionCount))}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0176D3] text-white"
                      >
                        Launch
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0176D3]" />
                {selectedCert.title} — Practice Mock Exam ({mockQuestions.length} Questions)
              </div>
              <button
                onClick={() => setMockQuestions(null)}
                className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                Exit Mock Exam
              </button>
            </div>

            {submittedScore && (
              <div
                className={`p-4 rounded-xl border flex items-center justify-between ${
                  submittedScore.passed
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 text-amber-900 dark:text-amber-200'
                }`}
              >
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <Award className="w-5 h-5" />
                  <span>
                    Score: {submittedScore.score}% ({submittedScore.passed ? 'PASSED' : `Needs ${activePass}% to pass`})
                  </span>
                </div>
                <button
                  onClick={() => launchMockExam(mockQuestions.length)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0F172A] text-white"
                >
                  Retry
                </button>
              </div>
            )}

            <div className="space-y-4">
              {mockQuestions.map((q, idx) => (
                <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {idx + 1}. {q.prompt}
                  </div>
                  <div className="space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const chosen = answers[q.id] === oIdx;
                      const isCorrect = q.correctIndices.includes(oIdx);
                      return (
                        <button
                          key={oIdx}
                          disabled={Boolean(submittedScore)}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs ${
                            submittedScore && isCorrect
                              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                              : chosen
                              ? 'border-[#0176D3] bg-sky-50 dark:bg-sky-950/30'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          {String.fromCharCode(65 + oIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submittedScore && (
                    <div className="text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                      {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!submittedScore && (
              <button
                onClick={submitMockExam}
                className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-[#0176D3] text-white"
              >
                Submit Mock Exam
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface ProjectsViewProps {
  user: UserProfile | null;
  onSubmitted: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ user, onSubmitted }) => {
  const [selectedProj, setSelectedProj] = useState<GuidedProject>(GUIDED_PROJECTS[0]);
  const [submissionCode, setSubmissionCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setMsg('Sign in with Google to submit your project deliverable.');
      return;
    }
    if (submissionCode.trim().length < 20) {
      setMsg('Provide your GitHub URL, Apex/LWC code, or architectural summary (min 20 characters).');
      return;
    }
    setSubmitting(true);
    setMsg(null);
    try {
      await createSubmission({
        userId: user.uid,
        studentName: user.displayName,
        itemType: 'project',
        itemId: selectedProj.id,
        itemTitle: selectedProj.title,
        codeOrNotes: submissionCode.trim(),
      });
      setSubmissionCode('');
      setMsg('Project submitted for Instructor grading!');
      onSubmitted();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Submission error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
      {/* 7 Guided Projects List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-1">
        <div className="px-3 py-2 text-xs font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800">
          {GUIDED_PROJECTS.length} Real-World Capstone Projects
        </div>
        {GUIDED_PROJECTS.map((proj) => {
          const active = proj.id === selectedProj.id;
          return (
            <button
              key={proj.id}
              onClick={() => {
                setSelectedProj(proj);
                setMsg(null);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-start gap-2.5 ${
                active
                  ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <FolderGit2 className="w-4 h-4 shrink-0 mt-0.5 opacity-80" />
              <div>
                <div className="text-xs font-semibold">
                  {proj.number}. {proj.title}
                </div>
                <div className={`text-[11px] ${active ? 'text-sky-200' : 'text-slate-500'}`}>
                  {proj.difficulty} · {proj.estimatedHours}h
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Project Blueprint Canvas */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-7">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Project #{selectedProj.number} · {selectedProj.domain} · {selectedProj.difficulty} · Est. {selectedProj.estimatedHours} hrs
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {selectedProj.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            {selectedProj.summary}
          </p>
        </div>

        {/* Requirements */}
        <section className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">1. Functional Requirements</h3>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            {selectedProj.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0176D3] shrink-0 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Data Model */}
        <section className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">2. Salesforce Data Model</h3>
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-4 py-2.5 font-semibold">Object</th>
                  <th className="px-4 py-2.5 font-semibold">Key Fields</th>
                  <th className="px-4 py-2.5 font-semibold">Relationship</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {selectedProj.dataModel.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2.5 font-mono font-semibold text-[#0176D3]">{row.objectName}</td>
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.fields.join(', ')}</td>
                    <td className="px-4 py-2.5 text-slate-500">{row.relationship}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Implementation Steps */}
        <section className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">3. Build Steps</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedProj.steps.map((s, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
                <div className="text-xs font-bold text-slate-900 dark:text-white">{s.title}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Code Examples */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">4. Reference Code & Formulas</h3>
          {selectedProj.codeExamples.map((ex, i) => (
            <div key={i} className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">{ex.title}</div>
              <pre className="p-4 rounded-xl bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto">
                {ex.code}
              </pre>
            </div>
          ))}
        </section>

        {/* Testing & Expected Output */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-900 dark:text-white">Testing Verification</div>
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
              {selectedProj.testingChecklist.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-1.5">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Expected Output</div>
            <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
              {selectedProj.expectedOutput}
            </p>
          </div>
        </section>

        {/* Project Submission Form */}
        <form onSubmit={handleSubmitProject} className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Submit Project Deliverable</h3>
          <textarea
            value={submissionCode}
            onChange={(e) => setSubmissionCode(e.target.value)}
            rows={4}
            placeholder="Paste your GitHub repository link, Apex/LWC solution, or implementation notes..."
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
          />
          {msg && <p className="text-xs text-[#0176D3] font-medium">{msg}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-xl bg-[#0F172A] dark:bg-[#0176D3] text-white"
          >
            <Send className="w-3.5 h-3.5" />
            {submitting ? 'Submitting...' : 'Submit Project for Review'}
          </button>
        </form>
      </div>
    </div>
  );
};
