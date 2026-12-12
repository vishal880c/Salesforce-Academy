import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  HelpCircle,
  Play,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ALL_MODULES, TRACK_CATALOG } from '../data/tracks/advancedAndIndex';
import { getQuestionsForModule, getTotalAcademyQuestionCount } from '../data/questionBank';
import { Question, QuestionDifficulty, QuestionType, UserProfile } from '../types/academy';
import { issueCertificate, saveQuizAttempt } from '../services/academyDb';

interface QuestionBankViewProps {
  user: UserProfile | null;
  initialModuleId: string;
  customQuestions: Question[];
  onAttemptSaved: () => void;
  onAskAi: (prompt: string, code: string, mode: string) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  user,
  initialModuleId,
  customQuestions,
  onAttemptSaved,
  onAskAi,
}) => {
  const [moduleId, setModuleId] = useState<string>(initialModuleId || ALL_MODULES[0].id);
  const [diffFilter, setDiffFilter] = useState<QuestionDifficulty | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedMap, setSelectedMap] = useState<Record<string, number[]>>({});
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [examStartedAt, setExamStartedAt] = useState<number>(Date.now());
  const [examResult, setExamResult] = useState<{ score: number; correct: number; total: number } | null>(null);
  const [savingAttempt, setSavingAttempt] = useState(false);

  const selectedModule = ALL_MODULES.find((m) => m.id === moduleId) || ALL_MODULES[0];

  const moduleQuestions = useMemo(() => {
    const builtIn = getQuestionsForModule(moduleId);
    const matchingCustom = customQuestions.filter((q) => q.moduleId === moduleId);
    return [...matchingCustom, ...builtIn];
  }, [moduleId, customQuestions]);

  const filteredQuestions = useMemo(() => {
    return moduleQuestions.filter((q) => {
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      if (typeFilter !== 'all' && q.questionType !== typeFilter) return false;
      return true;
    });
  }, [moduleQuestions, diffFilter, typeFilter]);

  const activeQuestions = mode === 'exam' ? filteredQuestions.slice(0, 20) : filteredQuestions;
  const pageSize = mode === 'exam' ? 20 : 10;
  const pageQuestions = activeQuestions.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const totalPages = Math.max(1, Math.ceil(activeQuestions.length / pageSize));

  const toggleOption = (q: Question, optIdx: number) => {
    if (mode === 'practice' && revealedMap[q.id]) return;
    if (mode === 'exam' && examResult) return;

    setSelectedMap((prev) => {
      const curr = prev[q.id] || [];
      if (q.questionType === 'multiple-select') {
        const exists = curr.includes(optIdx);
        return {
          ...prev,
          [q.id]: exists ? curr.filter((i) => i !== optIdx) : [...curr, optIdx].sort(),
        };
      }
      return { ...prev, [q.id]: [optIdx] };
    });
  };

  const isQuestionCorrect = (q: Question): boolean => {
    const chosen = [...(selectedMap[q.id] || [])].sort();
    const correct = [...q.correctIndices].sort();
    return chosen.length === correct.length && chosen.every((v, i) => v === correct[i]);
  };

  const handleSubmitExam = async () => {
    let correctCount = 0;
    activeQuestions.forEach((q) => {
      if (isQuestionCorrect(q)) correctCount++;
    });
    const total = Math.max(1, activeQuestions.length);
    const score = Math.round((correctCount / total) * 100);
    setExamResult({ score, correct: correctCount, total });

    const revealedAll: Record<string, boolean> = {};
    activeQuestions.forEach((q) => {
      revealedAll[q.id] = true;
    });
    setRevealedMap(revealedAll);

    if (user) {
      setSavingAttempt(true);
      try {
        await saveQuizAttempt({
          userId: user.uid,
          moduleId: selectedModule.id,
          examTitle: `${selectedModule.title} Assessment`,
          score,
          totalQuestions: total,
          correctCount,
          difficulty: diffFilter,
          durationSeconds: Math.max(1, Math.round((Date.now() - examStartedAt) / 1000)),
        });
        if (score >= 80) {
          await issueCertificate({
            userId: user.uid,
            studentName: user.displayName,
            trackId: selectedModule.trackId,
            trackTitle: `${selectedModule.trackTitle} (${selectedModule.title})`,
            scorePercent: score,
          });
        }
        onAttemptSaved();
      } catch {
        // Error surface handled if needed
      } finally {
        setSavingAttempt(false);
      }
    }
  };

  const startFreshExam = () => {
    setMode('exam');
    setCurrentPage(0);
    setSelectedMap({});
    setRevealedMap({});
    setExamResult(null);
    setExamStartedAt(Date.now());
  };

  const beginnerCount = moduleQuestions.filter((q) => q.difficulty === 'beginner').length;
  const intermediateCount = moduleQuestions.filter((q) => q.difficulty === 'intermediate').length;
  const advancedCount = moduleQuestions.filter((q) => q.difficulty === 'advanced').length;

  return (
    <div className="space-y-5">
      {/* Top Controls Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <select
            value={moduleId}
            onChange={(e) => {
              setModuleId(e.target.value);
              setCurrentPage(0);
              setSelectedMap({});
              setRevealedMap({});
              setExamResult(null);
            }}
            aria-label="Select Curriculum Module"
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-slate-100 max-w-sm"
          >
            {TRACK_CATALOG.map((trk) => (
              <optgroup key={trk.id} label={trk.title}>
                {ALL_MODULES.filter((m) => m.trackId === trk.id).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.order}. {m.title} (100 MCQs)
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {(
              [
                { id: 'all', label: `All (${moduleQuestions.length})` },
                { id: 'beginner', label: `Beginner (${beginnerCount})` },
                { id: 'intermediate', label: `Intermediate (${intermediateCount})` },
                { id: 'advanced', label: `Advanced (${advancedCount})` },
              ] as const
            ).map((d) => (
              <button
                key={d.id}
                onClick={() => {
                  setDiffFilter(d.id);
                  setCurrentPage(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  diffFilter === d.id
                    ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as QuestionType | 'all');
              setCurrentPage(0);
            }}
            aria-label="Filter Question Type"
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-200"
          >
            <option value="all">All Question Types</option>
            <option value="multiple-choice">Multiple Choice</option>
            <option value="multiple-select">Multiple Select</option>
            <option value="true-false">True / False</option>
            <option value="scenario">Scenario-Based</option>
            <option value="output">Output-Based</option>
            <option value="debugging">Debugging</option>
            <option value="coding">Coding</option>
            <option value="interview">Interview</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setMode('practice');
              setExamResult(null);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              mode === 'practice'
                ? 'bg-[#0F172A] dark:bg-[#0176D3] border-transparent text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            Practice Mode
          </button>
          <button
            onClick={startFreshExam}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              mode === 'exam'
                ? 'bg-[#0F172A] dark:bg-[#0176D3] border-transparent text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            20-Q Assessment
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        <span>
          Total Academy Question Bank: <strong className="text-slate-800 dark:text-slate-200">{(getTotalAcademyQuestionCount() + customQuestions.length).toLocaleString()}</strong> verified MCQs across {ALL_MODULES.length} modules
        </span>
        <span>
          Showing {filteredQuestions.length} matching questions · Page {currentPage + 1} of {totalPages}
        </span>
      </div>

      {/* Exam Score Result Banner */}
      {examResult && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950/50 flex items-center justify-center text-[#0176D3]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Assessment Complete: {examResult.score}% ({examResult.correct}/{examResult.total} Correct)
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {examResult.score >= 80
                  ? 'Mastery achieved! Certificate awarded to your Student Dashboard.'
                  : 'Review explanations below and retry to achieve 80%+ Mastery.'}
                {savingAttempt ? ' Saving score...' : ''}
              </div>
            </div>
          </div>
          <button
            onClick={startFreshExam}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F172A] dark:bg-[#0176D3] text-white"
          >
            Retake Assessment
          </button>
        </div>
      )}

      {/* Question Cards */}
      <div className="space-y-4">
        {pageQuestions.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center text-sm text-slate-500">
            <Filter className="w-6 h-6 mx-auto mb-2 opacity-60" />
            No questions match this exact filter combination. Try resetting Question Type to All.
          </div>
        ) : (
          pageQuestions.map((q, idx) => {
            const globalNum = currentPage * pageSize + idx + 1;
            const chosen = selectedMap[q.id] || [];
            const isRevealed = Boolean(revealedMap[q.id]);
            const passed = isQuestionCorrect(q);

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    Q{globalNum} · {q.topic} · {q.questionType} · {q.difficulty}
                    {q.isCustom ? ' · Instructor Added' : ''}
                  </span>
                  <button
                    onClick={() =>
                      onAskAi(
                        `Explain why the correct answer is right for this Salesforce question: "${q.prompt}"`,
                        q.codeSnippet || '',
                        'explain_concept'
                      )
                    }
                    className="inline-flex items-center gap-1 text-[#0176D3] font-medium hover:underline"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Explain
                  </button>
                </div>

                <div className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {q.prompt}
                </div>

                {q.codeSnippet && (
                  <pre className="p-4 rounded-xl bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto">
                    {q.codeSnippet}
                  </pre>
                )}

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen.includes(optIdx);
                    const isRightOpt = q.correctIndices.includes(optIdx);

                    let optStyle =
                      'border-slate-200 dark:border-slate-800 hover:border-[#0176D3] text-slate-700 dark:text-slate-200';
                    if (isRevealed) {
                      if (isRightOpt) {
                        optStyle =
                          'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-medium';
                      } else if (isSelected && !isRightOpt) {
                        optStyle =
                          'border-red-400 bg-red-50/70 dark:bg-red-950/30 text-red-900 dark:text-red-200';
                      }
                    } else if (isSelected) {
                      optStyle =
                        'border-[#0176D3] bg-sky-50/70 dark:bg-sky-950/40 text-[#0176D3] dark:text-sky-200 font-medium';
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => toggleOption(q, optIdx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs leading-relaxed transition-colors flex items-start gap-3 ${optStyle}`}
                      >
                        <span className="font-mono font-bold shrink-0 mt-0.5">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isRevealed && isRightOpt && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {isRevealed && isSelected && !isRightOpt && (
                          <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {mode === 'practice' && !isRevealed && (
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-400">
                      {q.questionType === 'multiple-select' ? 'Select all matching options' : 'Select one option'}
                    </span>
                    <button
                      disabled={chosen.length === 0}
                      onClick={() => setRevealedMap((prev) => ({ ...prev, [q.id]: true }))}
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F172A] dark:bg-[#0176D3] text-white disabled:opacity-40"
                    >
                      Check Answer
                    </button>
                  </div>
                )}

                {isRevealed && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                      passed
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div className="font-semibold mb-1 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-[#0176D3]" />
                      {passed ? 'Correct Answer!' : 'Detailed Explanation'}
                    </div>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Pagination & Exam Submit Footer */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 0}
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <span className="text-xs text-slate-600 dark:text-slate-300 tabular-nums px-2">
            Page {currentPage + 1} / {totalPages}
          </span>
          <button
            disabled={currentPage + 1 >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {mode === 'exam' && !examResult && (
          <button
            onClick={handleSubmitExam}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#0176D3] text-white hover:opacity-90"
          >
            <Clock className="w-3.5 h-3.5" />
            Submit 20-Question Assessment
          </button>
        )}
      </div>
    </div>
  );
};
