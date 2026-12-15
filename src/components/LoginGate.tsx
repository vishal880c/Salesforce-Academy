import React from 'react';
import {
  Award,
  BookOpen,
  Code2,
  Lock,
  LogOut,
  Map as MapIcon,
  Moon,
  ShieldAlert,
  Sparkles,
  Sun,
} from 'lucide-react';

interface LoginGateProps {
  onSignIn: () => void;
  signingIn: boolean;
  authError: string | null;
  onDismissError: () => void;
  pendingUserEmail?: string | null;
  onRetryProfileSync?: () => void;
  onSignOutPending?: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const LoginGate: React.FC<LoginGateProps> = ({
  onSignIn,
  signingIn,
  authError,
  onDismissError,
  pendingUserEmail,
  onRetryProfileSync,
  onSignOutPending,
  darkMode,
  onToggleDarkMode,
}) => {
  const highlights = [
    {
      icon: BookOpen,
      title: 'Full Salesforce Curriculum',
      description:
        'Admin, Apex, SOQL/SOSL, Flows, LWC, Sales & Service Cloud, and PD1 Prep with visual diagrams.',
    },
    {
      icon: MapIcon,
      title: 'Personal Progress Roadmap',
      description:
        'Track your 5-stage journey from CRM Fundamentals to Platform Developer I readiness.',
    },
    {
      icon: Code2,
      title: 'Practical Labs & Playground',
      description:
        'Practice Apex, SOQL queries, and real-world scenario labs inside an interactive workspace.',
    },
    {
      icon: Award,
      title: 'Exam Prep & AI Tutor',
      description:
        'Practice curated MCQs, debug code with the AI Tutor in English or Hinglish, and earn certificates.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar */}
      <header className="w-full border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0176D3] to-[#0B2241] flex items-center justify-center text-white font-extrabold text-sm shadow-sm">
              SF
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                Salesforce Academy
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Learning Platform
              </div>
            </div>
          </div>

          <button
            onClick={onToggleDarkMode}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle color theme"
          >
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>

      {/* Main Centered Gate Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-10">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
          {/* Left Column: Curriculum Context */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#EEF4FF] dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-900 text-[#0176D3] text-xs font-semibold">
                <Lock className="w-3.5 h-3.5" />
                Sign-In Required to Enter
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Master Salesforce Admin, Apex &amp; PD1 in One Workspace
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Please sign in with your account to enter Salesforce Academy. Your completed modules,
                Progress Roadmap, lab submissions, quiz history, and certificates are stored safely
                under your profile.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#0176D3]/10 text-[#0176D3] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white pt-1">
                      {item.title}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sign-In Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 text-center">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0176D3] to-[#0B2241] text-white flex items-center justify-center mx-auto shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Sign In to Continue
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Access to lessons, labs, coding playground, and AI Tutor requires an authenticated
                learner account.
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 space-y-1">
                <div className="font-semibold">Unable to sign in</div>
                <div>{authError}</div>
                <button
                  type="button"
                  onClick={onDismissError}
                  className="text-[11px] font-semibold underline pt-0.5"
                >
                  Dismiss
                </button>
              </div>
            )}

            {pendingUserEmail && onRetryProfileSync ? (
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 text-xs text-slate-700 dark:text-slate-200 text-center">
                  Signed in as <span className="font-bold">{pendingUserEmail}</span>
                </div>
                <button
                  type="button"
                  onClick={onRetryProfileSync}
                  disabled={signingIn}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#0B2241] hover:bg-[#13335F] dark:bg-[#0176D3] dark:hover:bg-[#0165B8] text-white text-sm font-bold shadow-sm transition-colors disabled:opacity-60"
                >
                  {signingIn ? 'Loading Profile...' : 'Continue to Academy'}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onSignIn}
                    disabled={signingIn}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
                  >
                    Switch Account
                  </button>
                  {onSignOutPending && (
                    <button
                      type="button"
                      onClick={onSignOutPending}
                      disabled={signingIn}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
                    >
                      Sign Out
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                disabled={signingIn}
                className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl bg-[#0B2241] hover:bg-[#13335F] dark:bg-[#0176D3] dark:hover:bg-[#0165B8] text-white text-sm font-bold shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#FFFFFF"
                    d="M21.35 11.1H12v2.98h5.35c-.23 1.45-1.68 4.25-5.35 4.25-3.22 0-5.85-2.67-5.85-5.95s2.63-5.95 5.85-5.95c1.84 0 3.07.78 3.77 1.45l2.57-2.48C16.7 3.87 14.56 3 12 3 7.03 3 3 7.03 3 12s4.03 9 9 9c5.2 0 8.65-3.65 8.65-8.79 0-.59-.06-1.04-.15-1.11z"
                  />
                </svg>
                <span>{signingIn ? 'Opening Google Sign-In...' : 'Sign In with Google'}</span>
              </button>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-center">
              <div className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                Without signing in, entry to the Academy is locked.
              </div>
              <div className="text-[11px] text-slate-400">
                Allow popups in your browser if the Google sign-in window does not appear.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

interface SuspendedGateProps {
  email: string;
  onSignOut: () => void;
}

export const SuspendedAccountGate: React.FC<SuspendedGateProps> = ({ email, onSignOut }) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Account Access Suspended
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          Access to Salesforce Academy is currently disabled for{' '}
          <span className="font-semibold">{email || 'this account'}</span>. Contact an administrator
          to restore access, or sign out to switch accounts.
        </p>
        <button
          type="button"
          onClick={onSignOut}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white text-xs font-semibold hover:opacity-95"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );
};
