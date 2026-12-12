import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Eye,
  HelpCircle,
  Lightbulb,
  Send,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PRACTICAL_LABS } from '../data/labsAndProjects';
import { PracticalLab, UserProfile } from '../types/academy';
import { createSubmission } from '../services/academyDb';

interface PracticalLabWorkspaceProps {
  user: UserProfile | null;
  completedLabIds: string[];
  onCompleteLab: (labId: string) => Promise<void>;
  onAskAi: (prompt: string, code: string, mode: string) => void;
}

export const PracticalLabWorkspace: React.FC<PracticalLabWorkspaceProps> = ({
  user,
  completedLabIds,
  onCompleteLab,
  onAskAi,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedLab, setSelectedLab] = useState<PracticalLab>(PRACTICAL_LABS[0]);
  const [workText, setWorkText] = useState<string>(PRACTICAL_LABS[0].starterInput);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [validationResult, setValidationResult] = useState<{ passed: boolean; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);

  const categories = ['All', 'Declarative Admin', 'Automation & Analytics', 'Apex & SOQL', 'Lightning Web Components'];
  const filteredLabs =
    categoryFilter === 'All'
      ? PRACTICAL_LABS
      : PRACTICAL_LABS.filter((l) => l.category === categoryFilter);

  const handleSelectLab = (lab: PracticalLab) => {
    setSelectedLab(lab);
    setWorkText(lab.starterInput);
    setShowHints(false);
    setShowSolution(false);
    setValidationResult(null);
    setSubmitNotice(null);
  };

  const handleValidateLab = async () => {
    const lower = workText.toLowerCase();
    const missing = selectedLab.validationKeywords.filter((kw) => !lower.includes(kw.toLowerCase()));
    if (missing.length === 0 && workText.trim().length >= 25) {
      setValidationResult({
        passed: true,
        message: `All required Salesforce criteria verified (${selectedLab.validationKeywords.join(', ')}). Lab marked complete!`,
      });
      await onCompleteLab(selectedLab.id);
    } else {
      setValidationResult({
        passed: false,
        message: `Missing expected elements: ${missing.join(', ') || 'Write complete configuration details'}. Review instructions or check Hints.`,
      });
    }
  };

  const handleSubmitForReview = async () => {
    if (!user) {
      setSubmitNotice('Please sign in with Google to submit labs for Instructor review.');
      return;
    }
    setSubmitting(true);
    setSubmitNotice(null);
    try {
      await createSubmission({
        userId: user.uid,
        studentName: user.displayName,
        itemType: 'lab',
        itemId: selectedLab.id,
        itemTitle: selectedLab.title,
        codeOrNotes: workText,
      });
      await onCompleteLab(selectedLab.id);
      setSubmitNotice('Lab submitted for Instructor review and saved to your Assignment History.');
    } catch (err) {
      setSubmitNotice(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const isCompleted = completedLabIds.includes(selectedLab.id);

  return (
    <div className="space-y-5">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === cat
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {completedLabIds.length} / {PRACTICAL_LABS.length} Labs Completed · Guided Simulator (No external Salesforce Org required)
        </div>
      </div>

      {/* Main 3-Zone Lab Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_290px] gap-5">
        {/* Lab List */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-1.5 max-h-[680px] overflow-y-auto">
          {filteredLabs.map((lab) => {
            const done = completedLabIds.includes(lab.id);
            const active = selectedLab.id === lab.id;
            return (
              <button
                key={lab.id}
                onClick={() => handleSelectLab(lab)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-start gap-2.5 ${
                  active
                    ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] text-white'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200'
                }`}
              >
                <span className="mt-0.5 shrink-0">
                  {done ? (
                    <CheckCircle2 className={`w-4 h-4 ${active ? 'text-sky-300' : 'text-emerald-600'}`} />
                  ) : (
                    <Wrench className="w-4 h-4 opacity-60" />
                  )}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">
                    {lab.order}. {lab.title}
                  </div>
                  <div className={`text-[11px] mt-0.5 ${active ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    {lab.difficulty} · {lab.estimatedMinutes}m
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Center Lab Workspace */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {selectedLab.category} · {selectedLab.difficulty}
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                Lab {selectedLab.order}: {selectedLab.title}
              </h2>
            </div>
            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Completed
              </span>
            )}
          </div>

          <div className="p-6 space-y-5">
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{selectedLab.description}</p>

            <div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-2">Step-by-Step Instructions</h3>
              <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-decimal pl-5">
                {selectedLab.instructions.map((step, i) => (
                  <li key={i} className="leading-relaxed">{step}</li>
                ))}
              </ol>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-900 dark:text-white">
                  Your Configuration / Code Workspace
                </label>
                <span className="text-[11px] text-slate-500">Expected: {selectedLab.expectedResult}</span>
              </div>
              <textarea
                value={workText}
                onChange={(e) => setWorkText(e.target.value)}
                rows={10}
                spellCheck={false}
                className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#0F172A] text-slate-100 font-mono text-xs leading-6 focus:outline-none focus:ring-2 focus:ring-[#0176D3]"
              />
            </div>

            {validationResult && (
              <div
                className={`p-3.5 rounded-xl border text-xs ${
                  validationResult.passed
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200'
                }`}
              >
                {validationResult.message}
              </div>
            )}

            {submitNotice && (
              <div className="p-3.5 rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200 text-xs">
                {submitNotice}
              </div>
            )}

            {showHints && (
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  Lab Hints
                </div>
                {selectedLab.hints.map((h, i) => (
                  <p key={i} className="text-xs text-slate-600 dark:text-slate-300">
                    • {h}
                  </p>
                ))}
              </div>
            )}

            {showSolution && (
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                <div className="text-xs font-semibold text-slate-900 dark:text-white mb-2">Reference Solution</div>
                <pre className="p-3 rounded-lg bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto">
                  {selectedLab.sampleSolution}
                </pre>
              </div>
            )}
          </div>
        </div>

        {/* Right Lab Toolbox Panel */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 h-fit space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Lab Actions</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleValidateLab}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-[#0F172A] dark:bg-[#0176D3] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Verify Lab</span>
              </button>
              <button
                onClick={handleSubmitForReview}
                disabled={submitting}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0176D3] text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors"
              >
                <Send className="w-4 h-4 text-[#0176D3]" />
                <span>{submitting ? 'Sending...' : 'Submit Review'}</span>
              </button>
              <button
                onClick={() => setShowHints((s) => !s)}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0176D3] text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-amber-500" />
                <span>{showHints ? 'Hide Hints' : 'Show Hints'}</span>
              </button>
              <button
                onClick={() => setShowSolution((s) => !s)}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0176D3] text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors"
              >
                <Eye className="w-4 h-4 text-slate-500" />
                <span>{showSolution ? 'Hide Solution' : 'View Solution'}</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">AI Lab Mentor</h3>
            <button
              onClick={() =>
                onAskAi(
                  `Give me a guided hint for this Salesforce practical lab without spoiling the entire answer: "${selectedLab.title}". Instructions: ${selectedLab.instructions.join(' ')}`,
                  workText,
                  'hint'
                )
              }
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50/60 dark:bg-sky-950/30 text-[#0176D3] dark:text-sky-300 text-xs font-semibold hover:bg-sky-100/60 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Tutor for a Hint</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
