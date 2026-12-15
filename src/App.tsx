import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getRedirectResult, onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  Award,
  BookOpen,
  Bot,
  ChevronRight,
  Code2,
  FolderGit2,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  Menu,
  Moon,
  Search,
  Shield,
  Sparkles,
  Sun,
  TrendingUp,
  Wrench,
  X,
} from 'lucide-react';
import {
  auth,
  ensureSessionPersistence,
  formatAuthError,
  googleProvider,
  SESSION_AUTH_FLAG,
} from './lib/firebase';
import {
  ensureUserProfile,
  fetchAllUsers,
  fetchCertConfigOverrides,
  fetchCertificates,
  fetchCourses,
  fetchCustomQuestions,
  fetchMockExams,
  fetchQuizAttempts,
  fetchSubmissions,
  isPermanentAdminEmail,
  updateUserProgressFields,
} from './services/academyDb';
import { ALL_MODULES } from './data/tracks/advancedAndIndex';
import { CERTIFICATION_PATHS, GUIDED_PROJECTS, PRACTICAL_LABS } from './data/labsAndProjects';
import {
  CertConfigOverride,
  CertificateRecord,
  CourseRecord,
  MockExamRecord,
  Question,
  QuizAttempt,
  SubmissionRecord,
  TrackId,
  UserProfile,
} from './types/academy';
import { StudentDashboard } from './components/StudentDashboard';
import { CurriculumView } from './components/CurriculumView';
import { QuestionBankView } from './components/QuestionBankView';
import { PracticalLabWorkspace } from './components/PracticalLabWorkspace';
import { CodingPlayground } from './components/CodingPlayground';
import { AiTutorView } from './components/AiTutorView';
import { CertificationsView, ProjectsView } from './components/CertificationsAndProjects';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginGate, SuspendedAccountGate } from './components/LoginGate';
import { PromptBuilderTutorialView } from './components/PromptBuilderTutorialView';
import { PromptBuilderCourseView } from './components/PromptBuilderCourseView';
import { ALL_COURSE_LESSONS } from './data/promptBuilderCourseData';

type NavSection =
  | 'dashboard'
  | 'curriculum'
  | 'roadmap'
  | 'progress'
  | 'pb-course'
  | 'pb-tutorial'
  | 'questions'
  | 'labs'
  | 'playground'
  | 'ai-tutor'
  | 'certifications'
  | 'projects'
  | 'admin';

const SECTION_META: Record<NavSection, { breadcrumb: string[]; title: string }> = {
  dashboard: { breadcrumb: ['Main Menu', 'Dashboard'], title: 'Dashboard' },
  curriculum: { breadcrumb: ['Main Menu', 'My Learning'], title: 'My Learning' },
  roadmap: { breadcrumb: ['Main Menu', 'Progress Roadmap'], title: 'Progress Roadmap' },
  progress: { breadcrumb: ['Main Menu', 'My Progress'], title: 'My Progress' },
  'pb-course': {
    breadcrumb: ['Practice & Tools', 'Prompt Builder Course'],
    title: 'Salesforce Prompt Builder Learning Module',
  },
  'pb-tutorial': {
    breadcrumb: ['Practice & Tools', 'Prompt Builder Setup'],
    title: 'Prompt Builder Step-by-Step Setup',
  },
  questions: { breadcrumb: ['Practice & Tools', 'Question Bank'], title: 'MCQ Question Bank' },
  labs: { breadcrumb: ['Practice & Tools', 'Practical Labs'], title: 'Practical Learning Lab' },
  playground: { breadcrumb: ['Practice & Tools', 'Playground'], title: 'Coding Playground' },
  'ai-tutor': { breadcrumb: ['Practice & Tools', 'AI Tutor'], title: 'AI Salesforce Tutor' },
  certifications: { breadcrumb: ['Practice & Tools', 'Certifications'], title: 'Certification Preparation' },
  projects: { breadcrumb: ['Practice & Tools', 'Projects'], title: 'Real-World Projects' },
  admin: { breadcrumb: ['Administration', 'Console'], title: 'Admin & Instructor Panel' },
};

export default function App() {
  const [activeView, setActiveView] = useState<NavSection>('dashboard');
  const [selectedTrackId, setSelectedTrackId] = useState<TrackId>('fundamentals');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(ALL_MODULES[0].id);
  const [quizModuleId, setQuizModuleId] = useState<string>(ALL_MODULES[0].id);

  // Auth & User Profile
  const [authReady, setAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [pendingAuthEmail, setPendingAuthEmail] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const inFlightSyncRef = useRef<{ uid: string; promise: Promise<UserProfile> } | null>(null);

  // Domain Data
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [mockExams, setMockExams] = useState<MockExamRecord[]>([]);
  const [certConfigs, setCertConfigs] = useState<CertConfigOverride[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);

  // UI Shell Controls
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sf_academy_theme') === 'dark';
    }
    return false;
  });
  const [showRibbon, setShowRibbon] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  // AI Tutor handoff request
  const [aiRequest, setAiRequest] = useState<{
    prompt: string;
    code: string;
    mode: string;
    language?: 'english' | 'hinglish';
    nonce: number;
  } | null>(null);

  // Prompt Builder Course deep-link request (from global search)
  const [courseLessonRequest, setCourseLessonRequest] = useState<{
    lessonId: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('sf_academy_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('sf_academy_theme', 'light');
    }
  }, [darkMode]);

  const loadWorkspaceData = useCallback(async (profile: UserProfile) => {
    const isStaff = profile.role === 'instructor' || profile.role === 'super_admin';
    const [crsRes, cqRes, examsRes, cfgsRes, attemptsRes, subsRes, certsRes] =
      await Promise.allSettled([
        fetchCourses(isStaff),
        fetchCustomQuestions(isStaff),
        fetchMockExams(isStaff),
        fetchCertConfigOverrides(),
        fetchQuizAttempts(isStaff ? undefined : profile.uid),
        fetchSubmissions(isStaff ? undefined : profile.uid),
        fetchCertificates(profile.uid),
      ]);

    setCourses(crsRes.status === 'fulfilled' ? crsRes.value : []);
    setCustomQuestions(cqRes.status === 'fulfilled' ? cqRes.value : []);
    setMockExams(examsRes.status === 'fulfilled' ? examsRes.value : []);
    setCertConfigs(cfgsRes.status === 'fulfilled' ? cfgsRes.value : []);
    setQuizAttempts(attemptsRes.status === 'fulfilled' ? attemptsRes.value : []);
    setSubmissions(subsRes.status === 'fulfilled' ? subsRes.value : []);
    setCertificates(certsRes.status === 'fulfilled' ? certsRes.value : []);

    if (isStaff) {
      try {
        const usersList = await fetchAllUsers();
        setAllUsers(usersList);
      } catch {
        setAllUsers([]);
      }
    } else {
      setAllUsers([]);
    }
  }, []);

  const syncUserProfile = useCallback(
    async (fbUser: User) => {
      if (!fbUser.emailVerified) {
        throw new Error('Please sign in with a Google account that has a verified email address.');
      }

      let profilePromise: Promise<UserProfile>;
      if (inFlightSyncRef.current && inFlightSyncRef.current.uid === fbUser.uid) {
        profilePromise = inFlightSyncRef.current.promise;
      } else {
        profilePromise = ensureUserProfile(fbUser);
        inFlightSyncRef.current = { uid: fbUser.uid, promise: profilePromise };
      }

      let profile: UserProfile;
      try {
        profile = await profilePromise;
      } finally {
        if (inFlightSyncRef.current?.uid === fbUser.uid) {
          inFlightSyncRef.current = null;
        }
      }

      setUserProfile(profile);
      setPendingAuthEmail(null);
      setAuthError(null);
      setAuthReady(true);
      if (profile.status !== 'suspended') {
        await loadWorkspaceData(profile);
      }
      return profile;
    },
    [loadWorkspaceData]
  );

  useEffect(() => {
    let active = true;
    let unsub: (() => void) | undefined;

    const initAuthGate = async () => {
      await ensureSessionPersistence();
      if (!active) return;

      const hasSessionLock =
        typeof window !== 'undefined' && sessionStorage.getItem(SESSION_AUTH_FLAG) === '1';

      if (!hasSessionLock && auth.currentUser) {
        try {
          await signOut(auth);
        } catch {
          // Ignore signOut cleanup errors
        }
      }

      if (!active) return;

      getRedirectResult(auth).catch(() => null);

      unsub = onAuthStateChanged(auth, async (fbUser) => {
        if (!active) return;

        const sessionVerified =
          typeof window !== 'undefined' && sessionStorage.getItem(SESSION_AUTH_FLAG) === '1';

        if (!fbUser || !sessionVerified) {
          if (fbUser && !sessionVerified) {
            try {
              await signOut(auth);
            } catch {
              // Ignore cleanup signOut error
            }
          }
          setUserProfile(null);
          setPendingAuthEmail(null);
          setCourses([]);
          setCustomQuestions([]);
          setMockExams([]);
          setCertConfigs([]);
          setQuizAttempts([]);
          setSubmissions([]);
          setCertificates([]);
          setAllUsers([]);
          setAuthReady(true);
          return;
        }

        setPendingAuthEmail(fbUser.email || fbUser.displayName || 'Google Account');
        try {
          await syncUserProfile(fbUser);
        } catch (err) {
          setAuthError(formatAuthError(err));
          setAuthReady(true);
        }
      });
    };

    void initAuthGate();

    return () => {
      active = false;
      if (unsub) unsub();
    };
  }, [syncUserProfile]);

  const handleSignIn = async () => {
    if (signingIn) return;
    setAuthError(null);
    setSigningIn(true);
    try {
      await ensureSessionPersistence();
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(SESSION_AUTH_FLAG, '1');
      }
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred?.user) {
        setPendingAuthEmail(cred.user.email || cred.user.displayName || 'Google Account');
        await syncUserProfile(cred.user);
      } else if (typeof window !== 'undefined') {
        sessionStorage.removeItem(SESSION_AUTH_FLAG);
      }
    } catch (err) {
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem(SESSION_AUTH_FLAG);
      }
      setAuthError(formatAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  const handleRetryProfileSync = async () => {
    const current = auth.currentUser;
    if (!current || signingIn) return;
    setAuthError(null);
    setSigningIn(true);
    try {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(SESSION_AUTH_FLAG, '1');
      }
      await syncUserProfile(current);
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(SESSION_AUTH_FLAG);
    }
    await signOut(auth);
    setUserProfile(null);
    setPendingAuthEmail(null);
    setAuthError(null);
    if (activeView === 'admin') {
      setActiveView('dashboard');
    }
  };

  const refreshAllData = async () => {
    if (!userProfile) return;
    if (auth.currentUser) {
      const refreshed = await ensureUserProfile(auth.currentUser);
      setUserProfile(refreshed);
      if (refreshed.status !== 'suspended') {
        await loadWorkspaceData(refreshed);
      }
    } else {
      await loadWorkspaceData(userProfile);
    }
  };

  const completedLessonIds = userProfile ? userProfile.completedLessonIds : [];
  const completedLabIds = userProfile ? userProfile.completedLabIds : [];
  const bookmarks = userProfile ? userProfile.bookmarks : [];

  const handleToggleLessonComplete = async (moduleId: string) => {
    if (!userProfile) return;
    const exists = completedLessonIds.includes(moduleId);
    const next = exists
      ? completedLessonIds.filter((id) => id !== moduleId)
      : [...completedLessonIds, moduleId];

    setUserProfile({ ...userProfile, completedLessonIds: next });
    await updateUserProgressFields(userProfile.uid, { completedLessonIds: next });
  };

  const handleToggleBookmark = async (moduleId: string) => {
    if (!userProfile) return;
    const exists = bookmarks.includes(moduleId);
    const next = exists ? bookmarks.filter((id) => id !== moduleId) : [...bookmarks, moduleId];

    setUserProfile({ ...userProfile, bookmarks: next });
    await updateUserProgressFields(userProfile.uid, { bookmarks: next });
  };

  const handleCompleteLab = async (labId: string) => {
    if (!userProfile || completedLabIds.includes(labId)) return;
    const next = [...completedLabIds, labId];
    setUserProfile({ ...userProfile, completedLabIds: next });
    await updateUserProgressFields(userProfile.uid, { completedLabIds: next });
  };

  const handleAskAi = (
    prompt: string,
    code: string,
    mode: string,
    language: 'english' | 'hinglish' = 'english'
  ) => {
    setAiRequest({ prompt, code, mode, language, nonce: Date.now() });
    setActiveView('ai-tutor');
  };

  const handleOpenModule = (trackId: TrackId, moduleId: string) => {
    setSelectedTrackId(trackId);
    setSelectedModuleId(moduleId);
    setActiveView('curriculum');
  };

  const handleOpenQuiz = (moduleId: string) => {
    setQuizModuleId(moduleId);
    setActiveView('questions');
  };

  // Global search across all 73 modules, 15 labs, 7 projects, and 10 certifications
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];

    const modMatches = ALL_MODULES.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.trackTitle.toLowerCase().includes(q) ||
        m.introduction.toLowerCase().includes(q)
    )
      .slice(0, 6)
      .map((m) => ({
        kind: 'Module' as const,
        id: m.id,
        title: m.title,
        subtitle: `${m.trackTitle} · ${m.level}`,
        action: () => handleOpenModule(m.trackId, m.id),
      }));

    const labMatches = PRACTICAL_LABS.filter(
      (l) => l.title.toLowerCase().includes(q) || l.category.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((l) => ({
        kind: 'Lab' as const,
        id: l.id,
        title: l.title,
        subtitle: `${l.category} · ${l.difficulty}`,
        action: () => setActiveView('labs'),
      }));

    const certMatches = CERTIFICATION_PATHS.filter(
      (c) => c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    )
      .slice(0, 2)
      .map((c) => ({
        kind: 'Cert' as const,
        id: c.id,
        title: c.title,
        subtitle: `${c.code} · Pass ${c.passingScore}%`,
        action: () => setActiveView('certifications'),
      }));

    const projMatches = GUIDED_PROJECTS.filter(
      (p) => p.title.toLowerCase().includes(q) || p.domain.toLowerCase().includes(q)
    )
      .slice(0, 2)
      .map((p) => ({
        kind: 'Project' as const,
        id: p.id,
        title: p.title,
        subtitle: `${p.domain} · ${p.difficulty}`,
        action: () => setActiveView('projects'),
      }));

    const courseMatches = ALL_COURSE_LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((l) => ({
        kind: 'Prompt Course' as const,
        id: l.id,
        title: l.title,
        subtitle: `Module ${l.moduleNumber} · Lesson ${l.moduleNumber}.${l.lessonNumber}`,
        action: () => {
          setCourseLessonRequest({ lessonId: l.id, nonce: Date.now() });
          setActiveView('pb-course');
        },
      }));

    return [...courseMatches, ...modMatches, ...labMatches, ...certMatches, ...projMatches];
  }, [searchQuery]);

  const activeModule = ALL_MODULES.find((m) => m.id === selectedModuleId) || ALL_MODULES[0];
  const isPermanentSuperAdmin =
    isPermanentAdminEmail(userProfile?.email) || userProfile?.role === 'super_admin';
  const isStaff = isPermanentSuperAdmin || userProfile?.role === 'instructor';

  const primaryNavItems: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'curriculum', label: 'My Learning', icon: BookOpen },
    { id: 'roadmap', label: 'Progress Roadmap', icon: MapIcon },
    { id: 'progress', label: 'My Progress', icon: TrendingUp },
  ];

  const toolNavItems: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'pb-course', label: 'Prompt Builder Course', icon: GraduationCap },
    { id: 'pb-tutorial', label: 'Prompt Setup Guide', icon: Sparkles },
    { id: 'questions', label: 'Question Bank', icon: HelpCircle },
    { id: 'labs', label: 'Practical Labs', icon: Wrench },
    { id: 'playground', label: 'Playground', icon: Code2 },
    { id: 'ai-tutor', label: 'AI Tutor', icon: Bot },
    { id: 'certifications', label: 'Certifications', icon: Award },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
  ];

  const currentMeta = SECTION_META[activeView];
  const dynamicBreadcrumb =
    activeView === 'curriculum'
      ? ['My Learning', activeModule.trackTitle, activeModule.title]
      : currentMeta.breadcrumb;

  const navigateTo = (section: NavSection) => {
    if (section === 'pb-course') {
      setCourseLessonRequest(null);
    }
    setActiveView(section);
    setMobileMenuOpen(false);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-sm">
        Loading Salesforce Academy...
      </div>
    );
  }

  if (!auth.currentUser || !auth.currentUser.emailVerified || !userProfile) {
    return (
      <LoginGate
        onSignIn={handleSignIn}
        signingIn={signingIn}
        authError={authError}
        onDismissError={() => setAuthError(null)}
        pendingUserEmail={pendingAuthEmail}
        onRetryProfileSync={handleRetryProfileSync}
        onSignOutPending={handleSignOut}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
      />
    );
  }

  if (userProfile.status === 'suspended') {
    return <SuspendedAccountGate email={userProfile.email ?? ''} onSignOut={handleSignOut} />;
  }

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"
        />
      )}

      {/* Left Sidebar (Mentori-inspired clean grouped navigation + bottom account card) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-[248px] shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 space-y-6 overflow-y-auto">
          {/* Brand Logo */}
          <div className="flex items-center justify-between px-2 pt-1">
            <button
              onClick={() => navigateTo('dashboard')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0176D3] to-[#0B2241] flex items-center justify-center text-white font-extrabold text-sm shadow-sm">
                SF
              </div>
              <div>
                <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                  Salesforce Academy
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Learning Platform</div>
              </div>
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-slate-700"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* MAIN MENU */}
          <nav className="space-y-1.5">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Main Menu
            </div>
            {primaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Practice & Tools Section */}
          <div className="space-y-1.5">
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Practice & Tools
            </div>
            {toolNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Administration Section (Role-gated) */}
          {isStaff && (
            <div className="space-y-1.5">
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Administration
              </div>
              <button
                onClick={() => navigateTo('admin')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeView === 'admin'
                    ? 'bg-gradient-to-r from-[#0B2241] to-[#173B6C] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Shield className="w-4 h-4 shrink-0" />
                <span>Admin Panel</span>
              </button>
            </div>
          )}
        </div>

        {/* Bottom Workspace / Account Card */}
        <div className="p-3.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Theme</span>
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle color theme"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </div>

          <div className="rounded-xl bg-[#0F172A] dark:bg-slate-800 text-white p-3 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0176D3] flex items-center justify-center font-bold text-xs shrink-0">
                {(userProfile.displayName || 'SF').slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold truncate">{userProfile.displayName}</div>
                {userProfile.email && (
                  <div className="text-[11px] text-sky-300 truncate">{userProfile.email}</div>
                )}
                <div className="text-[11px] text-slate-300 capitalize truncate">
                  {isPermanentSuperAdmin ? 'Permanent Super Admin' : userProfile.role.replace('_', ' ')} ·{' '}
                  {userProfile.streakCount}d streak
                </div>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold transition-colors"
            >
              <LogOut className="w-3 h-3" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Announcement / Goal Ribbon */}
        {showRibbon && (
          <div className="bg-gradient-to-r from-[#EEF4FF] via-[#F5F7FF] to-[#EEF4FF] dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 py-2.5 flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 flex-wrap">
              <span>
                {isPermanentSuperAdmin && userProfile.email ? (
                  <>
                    Permanent Super Admin: <strong>{userProfile.email}</strong> ·{' '}
                  </>
                ) : null}
                Daily goal: <strong className="tabular-nums">{userProfile.dailyGoalMinutes} mins</strong> ·{' '}
                <strong className="tabular-nums">{completedLessonIds.length}</strong> of {ALL_MODULES.length} modules completed.
              </span>
              <button
                onClick={() => navigateTo(isStaff ? 'admin' : 'roadmap')}
                className="font-semibold text-[#0176D3] hover:underline"
              >
                {isStaff ? 'Open Admin Panel' : 'View Progress Roadmap'}
              </button>
            </div>
            <button
              onClick={() => setShowRibbon(false)}
              aria-label="Dismiss announcement"
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Contextual Header (Breadcrumb + Title + Global Search + Action Buttons) */}
        <header className="px-4 sm:px-8 pt-6 pb-5 border-b border-slate-200/70 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-sm sticky top-0 z-20">
          <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-start gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden mt-1 p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                aria-label="Open navigation"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div>
                <div className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {dynamicBreadcrumb.map((crumb, idx) => (
                    <React.Fragment key={`${crumb}-${idx}`}>
                      {idx > 0 && <ChevronRight className="w-3 h-3 text-slate-400" />}
                      <span
                        className={
                          idx === dynamicBreadcrumb.length - 1
                            ? 'text-slate-900 dark:text-slate-200 font-medium'
                            : ''
                        }
                      >
                        {crumb}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                  {currentMeta.title}
                </h1>
              </div>
            </div>

            {/* Search & Header Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:flex-initial sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search modules, labs, certs..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-[#0176D3]"
                />

                {searchFocused && searchResults.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg overflow-hidden z-50">
                    {searchResults.map((res) => (
                      <button
                        key={`${res.kind}-${res.id}`}
                        onMouseDown={() => {
                          res.action();
                          setSearchQuery('');
                          setSearchFocused(false);
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                      >
                        <div className="text-[10px] font-bold uppercase text-[#0176D3]">{res.kind}</div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {res.title}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{res.subtitle}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => navigateTo('ai-tutor')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0176D3]" />
                Ask AI Tutor
              </button>

              <button
                onClick={() => navigateTo(activeView === 'playground' ? 'questions' : 'playground')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-[#0B2241] dark:bg-[#0176D3] text-white hover:opacity-95"
              >
                {activeView === 'playground' ? 'Practice Quiz' : 'Open Playground'}
              </button>
            </div>
          </div>

          {authError && (
            <div className="max-w-[1440px] mx-auto mt-3 p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-center justify-between">
              <span>{authError}</span>
              <button onClick={() => setAuthError(null)} className="font-semibold underline">
                Dismiss
              </button>
            </div>
          )}
        </header>

        {/* Active View Content */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1440px] w-full mx-auto">
          {(activeView === 'dashboard' || activeView === 'roadmap' || activeView === 'progress') && (
            <StudentDashboard
              section={activeView}
              user={userProfile}
              completedLessonIds={completedLessonIds}
              completedLabIds={completedLabIds}
              bookmarks={bookmarks}
              quizAttempts={quizAttempts}
              submissions={submissions}
              certificates={certificates}
              onOpenModule={handleOpenModule}
              onOpenQuiz={handleOpenQuiz}
              onToggleComplete={handleToggleLessonComplete}
              onOpenRoadmap={() => navigateTo('roadmap')}
              onRefreshData={refreshAllData}
              onSignIn={handleSignIn}
            />
          )}

          {activeView === 'curriculum' && (
            <CurriculumView
              user={userProfile}
              selectedTrackId={selectedTrackId}
              selectedModuleId={selectedModuleId}
              onSelectTrack={(trackId) => {
                setSelectedTrackId(trackId);
                const firstMod = ALL_MODULES.find((m) => m.trackId === trackId);
                if (firstMod) setSelectedModuleId(firstMod.id);
              }}
              onSelectModule={setSelectedModuleId}
              completedLessonIds={completedLessonIds}
              bookmarks={bookmarks}
              customCourses={courses}
              onToggleComplete={handleToggleLessonComplete}
              onToggleBookmark={handleToggleBookmark}
              onOpenQuiz={handleOpenQuiz}
              onAskAi={handleAskAi}
            />
          )}

          {activeView === 'questions' && (
            <QuestionBankView
              user={userProfile}
              initialModuleId={quizModuleId}
              customQuestions={customQuestions}
              onAttemptSaved={refreshAllData}
              onAskAi={(prompt, code, mode) => handleAskAi(prompt, code, mode)}
            />
          )}

          {activeView === 'labs' && (
            <PracticalLabWorkspace
              user={userProfile}
              completedLabIds={completedLabIds}
              onCompleteLab={handleCompleteLab}
              onAskAi={(prompt, code, mode) => handleAskAi(prompt, code, mode)}
            />
          )}

          {activeView === 'playground' && (
            <CodingPlayground
              user={userProfile}
              onAskAi={(prompt, code, mode) => handleAskAi(prompt, code, mode)}
            />
          )}

          {activeView === 'pb-course' && (
            <PromptBuilderCourseView
              userId={userProfile.uid}
              initialLessonRequest={courseLessonRequest}
              onAskAi={handleAskAi}
            />
          )}

          {activeView === 'pb-tutorial' && (
            <PromptBuilderTutorialView userId={userProfile.uid} onAskAi={handleAskAi} />
          )}

          {activeView === 'ai-tutor' && <AiTutorView initialRequest={aiRequest} />}

          {activeView === 'certifications' && (
            <CertificationsView
              user={userProfile}
              certConfigs={certConfigs}
              mockExams={mockExams}
              onRefreshData={refreshAllData}
            />
          )}

          {activeView === 'projects' && (
            <ProjectsView user={userProfile} onSubmitted={refreshAllData} />
          )}

          {activeView === 'admin' && isStaff && userProfile && (
            <AdminDashboard
              currentUser={userProfile}
              users={allUsers}
              courses={courses}
              customQuestions={customQuestions}
              mockExams={mockExams}
              quizAttempts={quizAttempts}
              submissions={submissions}
              onRefreshData={refreshAllData}
            />
          )}
        </main>
      </div>
    </div>
  );
}
