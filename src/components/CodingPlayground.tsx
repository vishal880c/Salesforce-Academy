import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Play,
  Save,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  analyzeSalesforceCode,
  CodeDiagnostic,
  executePracticeSoql,
  executePracticeSosl,
  QueryResult,
} from '../utils/salesforceEngine';
import { CodeSnippetRecord, UserProfile } from '../types/academy';
import { deleteCodeSnippet, fetchUserSnippets, saveCodeSnippet } from '../services/academyDb';

type EditorLang = 'apex' | 'soql' | 'sosl' | 'lwc';

interface CodePreset {
  id: string;
  language: EditorLang;
  title: string;
  description: string;
  code: string;
}

const CODE_PRESETS: CodePreset[] = [
  {
    id: 'apex-bulk-trigger',
    language: 'apex',
    title: 'Bulkified Trigger Handler (Best Practice)',
    description: 'Uses Set<Id>, Map<Id, Account>, WITH USER_MODE, and single DML outside loops.',
    code: `public with sharing class ContactSyncHandler {\n    public static void syncAccountCities(List<Account> newList, Map<Id, Account> oldMap) {\n        Map<Id, String> updatedCities = new Map<Id, String>();\n        for (Account acc : newList) {\n            if (acc.BillingCity != oldMap.get(acc.Id).BillingCity) {\n                updatedCities.put(acc.Id, acc.BillingCity);\n            }\n        }\n        if (updatedCities.isEmpty()) return;\n\n        List<Contact> contacts = [\n            SELECT Id, AccountId, MailingCity\n            FROM Contact\n            WHERE AccountId IN :updatedCities.keySet()\n            WITH USER_MODE\n        ];\n        for (Contact con : contacts) {\n            con.MailingCity = updatedCities.get(con.AccountId);\n        }\n        if (!contacts.isEmpty()) {\n            Database.update(contacts, false);\n        }\n    }\n}`,
  },
  {
    id: 'apex-buggy-exercise',
    language: 'apex',
    title: 'Exercise: Fix Governor Limit Bug',
    description: 'Spot and fix the SOQL + DML inside loop violation!',
    code: `public class BadOpportunityService {\n    public static void markVipAccounts(List<Opportunity> opps) {\n        for (Opportunity o : opps) {\n            Account a = [SELECT Id, Rating FROM Account WHERE Id = :o.AccountId LIMIT 1];\n            a.Rating = 'Hot';\n            update a;\n        }\n    }\n}`,
  },
  {
    id: 'soql-accounts',
    language: 'soql',
    title: 'Active Technology & Finance Accounts',
    description: 'Queries Practice Org Account records ordered by AnnualRevenue.',
    code: `SELECT Id, Name, Industry, Rating, AnnualRevenue, BillingCity\nFROM Account\nWHERE Active__c = 'Yes'\nWITH USER_MODE\nORDER BY AnnualRevenue DESC\nLIMIT 10`,
  },
  {
    id: 'soql-opps',
    language: 'soql',
    title: 'Open High-Value Opportunities',
    description: 'Queries open Opportunities over $80,000 with parent Account.Name.',
    code: `SELECT Id, Name, Account.Name, StageName, Amount, CloseDate\nFROM Opportunity\nWHERE IsClosed = false AND Amount >= 80000\nORDER BY Amount DESC\nLIMIT 10`,
  },
  {
    id: 'sosl-search',
    language: 'sosl',
    title: 'Multi-Object Search for "Global"',
    description: 'Full-text SOSL query across Account, Contact, and Opportunity.',
    code: `FIND {Global*} IN ALL FIELDS\nRETURNING\n  Account(Id, Name, Industry),\n  Contact(Id, Name, Email),\n  Opportunity(Id, Name, StageName)`,
  },
  {
    id: 'lwc-wire-card',
    language: 'lwc',
    title: 'LWC Reactive Wire + CustomEvent',
    description: 'Uses @api, @wire with $ reactive param, and lowercase CustomEvent.',
    code: `import { LightningElement, api, wire } from 'lwc';\nimport getStudentCourses from '@salesforce/apex/PortalController.getStudentCourses';\n\nexport default class StudentCourseCard extends LightningElement {\n    @api studentId;\n    courses = [];\n\n    @wire(getStudentCourses, { studentId: '$studentId' })\n    wiredCourses({ data, error }) {\n        if (data) this.courses = data;\n    }\n\n    handleSelect(event) {\n        const courseId = event.currentTarget.dataset.id;\n        this.dispatchEvent(new CustomEvent('courseselect', { detail: { courseId } }));\n    }\n}`,
  },
];

interface CodingPlaygroundProps {
  user: UserProfile | null;
  onAskAi: (prompt: string, code: string, mode: string) => void;
}

export const CodingPlayground: React.FC<CodingPlaygroundProps> = ({ user, onAskAi }) => {
  const [lang, setLang] = useState<EditorLang>('apex');
  const [title, setTitle] = useState('Bulkified Trigger Handler');
  const [code, setCode] = useState(CODE_PRESETS[0].code);
  const [diagnostics, setDiagnostics] = useState<CodeDiagnostic[]>([]);
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [savedSnippets, setSavedSnippets] = useState<CodeSnippetRecord[]>([]);
  const [loadingSnippets, setLoadingSnippets] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoadingSnippets(true);
    fetchUserSnippets(user.uid)
      .then(setSavedSnippets)
      .catch(() => {})
      .finally(() => setLoadingSnippets(false));
  }, [user]);

  const handleSelectLang = (nextLang: EditorLang) => {
    setLang(nextLang);
    const preset = CODE_PRESETS.find((p) => p.language === nextLang);
    if (preset) {
      setTitle(preset.title);
      setCode(preset.code);
    }
    setDiagnostics([]);
    setQueryResult(null);
  };

  const handleRunOrAnalyze = () => {
    const diags = analyzeSalesforceCode(lang, code);
    setDiagnostics(diags);
    if (lang === 'soql') {
      setQueryResult(executePracticeSoql(code));
    } else if (lang === 'sosl') {
      setQueryResult(executePracticeSosl(code));
    } else {
      setQueryResult(null);
    }
  };

  const handleCopy = async () => {
    let copiedOk = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
        copiedOk = true;
      }
    } catch {
      copiedOk = false;
    }
    if (!copiedOk) {
      try {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        copiedOk = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        copiedOk = false;
      }
    }
    if (copiedOk) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleSave = async () => {
    if (!user) {
      setSaveMessage('Sign in with Google to save snippets to your cloud workspace.');
      return;
    }
    setSaving(true);
    setSaveMessage(null);
    try {
      const saved = await saveCodeSnippet({
        userId: user.uid,
        title: title.trim() || `${lang.toUpperCase()} Snippet`,
        language: lang,
        code,
        notes: 'Saved from Coding Playground',
      });
      setSavedSnippets((prev) => [saved, ...prev.filter((s) => s.id !== saved.id)]);
      setSaveMessage('Snippet saved to your account.');
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : 'Failed to save snippet.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSnippet = async (id: string) => {
    try {
      await deleteCodeSnippet(id);
      setSavedSnippets((prev) => prev.filter((s) => s.id !== id));
    } catch {
      // handled in error boundary if needed
    }
  };

  const lineCount = code.split('\n').length;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
      {/* Main Editor Canvas */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        {/* Editor Header Bar */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {(['apex', 'soql', 'sosl', 'lwc'] as EditorLang[]).map((tab) => (
              <button
                key={tab}
                onClick={() => handleSelectLang(tab)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 uppercase tracking-wide ${
                  lang === tab
                    ? 'bg-white dark:bg-slate-950 text-[#0176D3] shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? 'Copied' : 'Copy Code'}
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Save Code'}
            </button>
            <button
              onClick={handleRunOrAnalyze}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F172A] dark:bg-[#0176D3] text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              {lang === 'soql' || lang === 'sosl' ? 'Run on Practice Org' : 'Analyze & Check Limits'}
            </button>
          </div>
        </div>

        {/* Snippet Title Input */}
        <div className="px-6 py-3 bg-slate-50/70 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Snippet Title"
            placeholder="Snippet title..."
            className="text-sm font-semibold bg-transparent border-none focus:outline-none text-slate-900 dark:text-slate-100 flex-1 min-w-[200px]"
          />
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Practice Org Dataset + Static Governor Analyzer · Not connected to live Production Org
          </span>
        </div>

        {saveMessage && (
          <div className="px-6 py-2.5 text-xs bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-200 border-b border-sky-200 dark:border-sky-900">
            {saveMessage}
          </div>
        )}

        {/* Code Editor Area */}
        <div className="p-6">
          <div className="flex rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0F172A] text-slate-100 overflow-hidden">
            <div
              aria-hidden="true"
              className="py-4 px-3 bg-slate-950/60 text-slate-500 font-mono text-xs select-none text-right leading-6 border-r border-slate-800 tabular-nums"
            >
              {Array.from({ length: lineCount }, (_, idx) => (
                <div key={idx}>{idx + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              rows={Math.max(13, Math.min(24, lineCount + 1))}
              className="w-full p-4 bg-transparent font-mono text-xs sm:text-sm leading-6 text-slate-100 focus:outline-none resize-y"
              aria-label={`${lang.toUpperCase()} Code Editor`}
            />
          </div>

          {/* Diagnostics & Errors Panel */}
          {diagnostics.length > 0 && (
            <div className="mt-5 space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Diagnostics & Governor Limit Check
              </div>
              {diagnostics.map((d, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                    d.severity === 'error'
                      ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900 text-red-900 dark:text-red-200'
                      : d.severity === 'warning'
                      ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
                      : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                  }`}
                >
                  {d.severity === 'error' ? (
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                  ) : d.severity === 'warning' ? (
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                  )}
                  <div className="text-xs leading-relaxed">
                    <div className="font-semibold">{d.title}</div>
                    <div className="mt-0.5 opacity-90">{d.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SOQL/SOSL Query Results Table */}
          {queryResult && (
            <div className="mt-5 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-[#0176D3]" />
                  Practice Org Query Results
                </span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {queryResult.totalSize} row(s)
                </span>
              </div>
              {queryResult.ok && queryResult.rows.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
                        {queryResult.columns.map((col) => (
                          <th key={col} className="px-4 py-2.5 font-semibold text-slate-600 dark:text-slate-300 font-mono">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {queryResult.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          {queryResult.columns.map((col) => (
                            <td key={col} className="px-4 py-2.5 font-mono text-slate-700 dark:text-slate-200 tabular-nums">
                              {String(row[col] ?? '')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-4 text-xs text-slate-500 dark:text-slate-400">
                  {queryResult.error || 'Query returned 0 matching records in the Practice Org dataset.'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Contextual Toolbox Panel (Matches Reference Screenshot Grid) */}
      <div className="space-y-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">AI & Code Tools</h3>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() =>
                onAskAi(
                  `Explain this ${lang.toUpperCase()} snippet line by line.`,
                  code,
                  lang === 'soql' || lang === 'sosl' ? 'explain_soql' : 'explain_apex'
                )
              }
              className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0176D3] hover:bg-sky-50/50 dark:hover:bg-slate-800 transition-colors text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <Sparkles className="w-4 h-4 text-[#0176D3]" />
              <span>AI Explain</span>
            </button>
            <button
              onClick={() =>
                onAskAi(
                  `Debug this ${lang.toUpperCase()} code for bugs, governor limits, and security issues.`,
                  code,
                  'debug_apex'
                )
              }
              className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0176D3] hover:bg-sky-50/50 dark:hover:bg-slate-800 transition-colors text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <Code2 className="w-4 h-4 text-[#0176D3]" />
              <span>AI Debug</span>
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            Examples & Exercises
          </h3>
          <div className="space-y-2">
            {CODE_PRESETS.filter((p) => p.language === lang).map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  setTitle(preset.title);
                  setCode(preset.code);
                  setDiagnostics([]);
                  setQueryResult(null);
                }}
                className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#0176D3] hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">{preset.title}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                  {preset.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            Saved Snippets ({savedSnippets.length})
          </h3>
          {loadingSnippets ? (
            <p className="text-xs text-slate-500">Loading saved snippets...</p>
          ) : savedSnippets.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user ? 'Click "Save Code" to store your snippets here.' : 'Sign in to save snippets across sessions.'}
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {savedSnippets.map((snip) => (
                <div
                  key={snip.id}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                >
                  <button
                    onClick={() => {
                      setLang(snip.language);
                      setTitle(snip.title);
                      setCode(snip.code);
                    }}
                    className="text-left flex-1 min-w-0"
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {snip.title}
                    </div>
                    <div className="text-[11px] text-slate-500 uppercase">{snip.language}</div>
                  </button>
                  <button
                    onClick={() => handleDeleteSnippet(snip.id)}
                    aria-label="Delete snippet"
                    className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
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
  );
};
