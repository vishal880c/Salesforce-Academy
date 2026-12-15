import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  CertConfigOverride,
  CertificateRecord,
  CodeSnippetRecord,
  CourseRecord,
  MockExamRecord,
  Question,
  QuizAttempt,
  SubmissionRecord,
  UserProfile,
  UserRole,
} from '../types/academy';

export const PERMANENT_ADMIN_EMAIL = 'vishal3rr@gmail.com';

export function isPermanentAdminEmail(email?: string | null): boolean {
  return Boolean(email && email.trim().toLowerCase() === PERMANENT_ADMIN_EMAIL);
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned || `id_${Date.now()}`;
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function ensureUserProfile(firebaseUser: User): Promise<UserProfile> {
  const uid = firebaseUser.uid;
  const userRef = doc(db, 'users', uid);
  const privateRef = doc(db, 'users', uid, 'private', 'info');
  const today = getTodayIsoDate();

  try {
    const snap = await getDoc(userRef);
    const isSuperAdminEmail =
      Boolean(firebaseUser.emailVerified) && isPermanentAdminEmail(firebaseUser.email);
    const safeDisplayName = (
      firebaseUser.displayName?.trim() ||
      firebaseUser.email?.split('@')[0]?.trim() ||
      'Salesforce Learner'
    ).slice(0, 120);

    if (!snap.exists()) {
      const initialRole: UserRole = isSuperAdminEmail ? 'super_admin' : 'student';
      const newProfile: UserProfile = {
        uid,
        displayName: safeDisplayName,
        role: initialRole,
        status: 'active',
        streakCount: 1,
        lastActiveDate: today,
        dailyGoalMinutes: 45,
        enrolledCourseIds: ['fundamentals', 'administrator'],
        completedLessonIds: [],
        completedLabIds: [],
        bookmarks: [],
      };

      await setDoc(userRef, {
        ...newProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      if (firebaseUser.email && firebaseUser.email.trim().length >= 3) {
        try {
          await setDoc(privateRef, {
            uid,
            email: firebaseUser.email.trim().slice(0, 254),
            updatedAt: serverTimestamp(),
          });
        } catch {
          // Non-blocking: private PII mirror will be retried on next sign-in
        }
      }

      if (isSuperAdminEmail) {
        try {
          const adminRef = doc(db, 'admins', uid);
          const adminSnap = await getDoc(adminRef);
          if (!adminSnap.exists()) {
            await setDoc(adminRef, {
              uid,
              role: 'super_admin',
              createdAt: serverTimestamp(),
            });
          }
        } catch {
          // Non-blocking: bootstrapped super admin email is also recognized in rules
        }
      }

      return { ...newProfile, email: firebaseUser.email || undefined };
    }

    const existing = snap.data() as Partial<UserProfile>;
    let effectiveRole: UserRole = existing.role || 'student';
    let effectiveStatus: 'active' | 'suspended' = existing.status || 'active';

    // Permanently enforce Super Admin privileges and /admins marker for PERMANENT_ADMIN_EMAIL
    if (isSuperAdminEmail) {
      if (effectiveRole !== 'super_admin' || effectiveStatus !== 'active') {
        try {
          await updateDoc(userRef, {
            role: 'super_admin',
            status: 'active',
            updatedAt: serverTimestamp(),
          });
          effectiveRole = 'super_admin';
          effectiveStatus = 'active';
        } catch {
          effectiveRole = 'super_admin';
          effectiveStatus = 'active';
        }
      }

      try {
        const adminRef = doc(db, 'admins', uid);
        const adminSnap = await getDoc(adminRef);
        if (!adminSnap.exists()) {
          await setDoc(adminRef, {
            uid,
            role: 'super_admin',
            createdAt: serverTimestamp(),
          });
        }
      } catch {
        // Non-blocking
      }
    }

    // Update streak if returning on a new day (non-blocking so a schema hiccup never blocks login)
    let nextStreak = typeof existing.streakCount === 'number' ? existing.streakCount : 1;
    let nextActiveDate = existing.lastActiveDate || today;
    if (existing.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      nextStreak = existing.lastActiveDate === yesterday ? nextStreak + 1 : 1;
      try {
        await updateDoc(userRef, {
          streakCount: nextStreak,
          lastActiveDate: today,
          updatedAt: serverTimestamp(),
        });
        nextActiveDate = today;
      } catch {
        // Keep existing values if streak write fails
      }
    }

    let email = firebaseUser.email || undefined;
    try {
      const privSnap = await getDoc(privateRef);
      if (!privSnap.exists() && firebaseUser.email && firebaseUser.email.trim().length >= 3) {
        await setDoc(privateRef, {
          uid,
          email: firebaseUser.email.trim().slice(0, 254),
          updatedAt: serverTimestamp(),
        });
      } else if (privSnap.exists()) {
        email = (privSnap.data() as { email?: string }).email || email;
      }
    } catch {
      // ignore private read fallback
    }

    return {
      uid: existing.uid || uid,
      displayName: existing.displayName?.trim() || safeDisplayName,
      role: effectiveRole,
      status: effectiveStatus,
      streakCount: nextStreak,
      lastActiveDate: nextActiveDate,
      dailyGoalMinutes: typeof existing.dailyGoalMinutes === 'number' ? existing.dailyGoalMinutes : 45,
      enrolledCourseIds: Array.isArray(existing.enrolledCourseIds)
        ? existing.enrolledCourseIds
        : ['fundamentals', 'administrator'],
      completedLessonIds: Array.isArray(existing.completedLessonIds)
        ? existing.completedLessonIds
        : [],
      completedLabIds: Array.isArray(existing.completedLabIds) ? existing.completedLabIds : [],
      bookmarks: Array.isArray(existing.bookmarks) ? existing.bookmarks : [],
      email,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
  }
}

export async function updateUserProgressFields(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      | 'displayName'
      | 'dailyGoalMinutes'
      | 'enrolledCourseIds'
      | 'completedLessonIds'
      | 'completedLabIds'
      | 'bookmarks'
      | 'streakCount'
      | 'lastActiveDate'
    >
  >
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const cleanUpdates: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.displayName !== undefined) cleanUpdates.displayName = updates.displayName.slice(0, 120);
    if (updates.dailyGoalMinutes !== undefined)
      cleanUpdates.dailyGoalMinutes = Math.min(720, Math.max(5, updates.dailyGoalMinutes));
    if (updates.enrolledCourseIds !== undefined)
      cleanUpdates.enrolledCourseIds = updates.enrolledCourseIds.slice(0, 30);
    if (updates.completedLessonIds !== undefined)
      cleanUpdates.completedLessonIds = updates.completedLessonIds.slice(0, 200);
    if (updates.completedLabIds !== undefined)
      cleanUpdates.completedLabIds = updates.completedLabIds.slice(0, 50);
    if (updates.bookmarks !== undefined)
      cleanUpdates.bookmarks = updates.bookmarks.slice(0, 100);
    if (updates.streakCount !== undefined) cleanUpdates.streakCount = updates.streakCount;
    if (updates.lastActiveDate !== undefined) cleanUpdates.lastActiveDate = updates.lastActiveDate;

    await updateDoc(doc(db, 'users', uid), cleanUpdates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminUpdateUserAccount(
  targetUid: string,
  updates: { role?: UserRole; status?: 'active' | 'suspended'; enrolledCourseIds?: string[] }
): Promise<void> {
  const path = `users/${targetUid}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.role) payload.role = updates.role;
    if (updates.status) payload.status = updates.status;
    if (updates.enrolledCourseIds) payload.enrolledCourseIds = updates.enrolledCourseIds.slice(0, 30);

    await updateDoc(doc(db, 'users', targetUid), payload);

    if (updates.role === 'super_admin') {
      await setDoc(doc(db, 'admins', targetUid), {
        uid: targetUid,
        role: 'super_admin',
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchAllUsers(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as UserProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveQuizAttempt(attempt: Omit<QuizAttempt, 'id' | 'createdAt'>): Promise<QuizAttempt> {
  const id = sanitizeId(`qa_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `quizAttempts/${id}`;
  const docData = {
    ...attempt,
    id,
    examTitle: attempt.examTitle.slice(0, 160),
    moduleId: attempt.moduleId.slice(0, 128),
    difficulty: attempt.difficulty.slice(0, 40),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'quizAttempts', id), docData);
    return { ...attempt, id };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchQuizAttempts(userId?: string): Promise<QuizAttempt[]> {
  const path = 'quizAttempts';
  try {
    const q = userId
      ? query(collection(db, path), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(50))
      : query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as QuizAttempt);
  } catch {
    // Fallback without composite index if needed
    try {
      const q = userId
        ? query(collection(db, path), where('userId', '==', userId), limit(50))
        : query(collection(db, path), limit(100));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as QuizAttempt);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }
}

export async function createSubmission(
  sub: Pick<SubmissionRecord, 'userId' | 'studentName' | 'itemType' | 'itemId' | 'itemTitle' | 'codeOrNotes'>
): Promise<SubmissionRecord> {
  const id = sanitizeId(`sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `submissions/${id}`;
  const payload = {
    id,
    userId: sub.userId,
    studentName: sub.studentName.slice(0, 120),
    itemType: sub.itemType,
    itemId: sub.itemId.slice(0, 128),
    itemTitle: sub.itemTitle.slice(0, 200),
    codeOrNotes: sub.codeOrNotes.slice(0, 20000),
    status: 'submitted' as const,
    feedback: '',
    grade: 0,
    reviewedBy: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'submissions', id), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function reviewSubmission(
  submissionId: string,
  review: { status: SubmissionRecord['status']; feedback: string; grade: number; reviewedBy: string }
): Promise<void> {
  const path = `submissions/${submissionId}`;
  try {
    await updateDoc(doc(db, 'submissions', submissionId), {
      status: review.status,
      feedback: review.feedback.slice(0, 4000),
      grade: Math.min(100, Math.max(0, review.grade)),
      reviewedBy: review.reviewedBy.slice(0, 128),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchSubmissions(userId?: string): Promise<SubmissionRecord[]> {
  const path = 'submissions';
  try {
    const q = userId
      ? query(collection(db, path), where('userId', '==', userId), limit(50))
      : query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as SubmissionRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCodeSnippet(
  snippet: Omit<CodeSnippetRecord, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<CodeSnippetRecord> {
  const isUpdate = Boolean(snippet.id);
  const id = sanitizeId(snippet.id || `snip_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `codeSnippets/${id}`;
  try {
    if (isUpdate) {
      await updateDoc(doc(db, 'codeSnippets', id), {
        title: snippet.title.slice(0, 140),
        language: snippet.language,
        code: snippet.code.slice(0, 25000),
        notes: snippet.notes.slice(0, 2000),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'codeSnippets', id), {
        id,
        userId: snippet.userId,
        title: snippet.title.slice(0, 140),
        language: snippet.language,
        code: snippet.code.slice(0, 25000),
        notes: snippet.notes.slice(0, 2000),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { ...snippet, id };
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function fetchUserSnippets(userId: string): Promise<CodeSnippetRecord[]> {
  const path = 'codeSnippets';
  try {
    const q = query(collection(db, path), where('userId', '==', userId), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CodeSnippetRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteCodeSnippet(snippetId: string): Promise<void> {
  const path = `codeSnippets/${snippetId}`;
  try {
    await deleteDoc(doc(db, 'codeSnippets', snippetId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function issueCertificate(
  cert: Omit<CertificateRecord, 'id' | 'issuedAt'>
): Promise<CertificateRecord> {
  const id = sanitizeId(`cert_${cert.trackId}_${cert.userId.slice(0, 16)}`);
  const path = `certificates/${id}`;
  try {
    const existing = await getDoc(doc(db, 'certificates', id));
    if (existing.exists()) {
      return existing.data() as CertificateRecord;
    }
    const payload = {
      id,
      userId: cert.userId,
      studentName: cert.studentName.slice(0, 120),
      trackId: cert.trackId.slice(0, 128),
      trackTitle: cert.trackTitle.slice(0, 160),
      scorePercent: Math.min(100, Math.max(0, cert.scorePercent)),
      issuedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'certificates', id), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchCertificates(userId: string): Promise<CertificateRecord[]> {
  const path = 'certificates';
  try {
    const q = query(collection(db, path), where('userId', '==', userId), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CertificateRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// --- Admin & Instructor Course / Question / Mock Exam Management ---

export async function saveCourseRecord(
  course: Omit<CourseRecord, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<CourseRecord> {
  const isUpdate = Boolean(course.id);
  const id = sanitizeId(course.id || `crs_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `courses/${id}`;
  try {
    if (isUpdate) {
      await updateDoc(doc(db, 'courses', id), {
        title: course.title.slice(0, 160),
        track: course.track.slice(0, 80),
        description: course.description.slice(0, 2000),
        level: course.level,
        published: course.published,
        instructorId: course.instructorId.slice(0, 128),
        resourceLinks: course.resourceLinks.slice(0, 20),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'courses', id), {
        id,
        title: course.title.slice(0, 160),
        track: course.track.slice(0, 80),
        description: course.description.slice(0, 2000),
        level: course.level,
        published: course.published,
        instructorId: course.instructorId.slice(0, 128),
        resourceLinks: course.resourceLinks.slice(0, 20),
        createdBy: course.createdBy,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { ...course, id };
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function fetchCourses(isStaff: boolean): Promise<CourseRecord[]> {
  const path = 'courses';
  try {
    const q = isStaff
      ? query(collection(db, path), limit(60))
      : query(collection(db, path), where('published', '==', true), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CourseRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteCourseRecord(courseId: string): Promise<void> {
  const path = `courses/${courseId}`;
  try {
    await deleteDoc(doc(db, 'courses', courseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveCustomQuestion(
  qItem: Omit<Question, 'id' | 'isCustom'> & { id?: string; createdBy: string; published?: boolean }
): Promise<Question> {
  const isUpdate = Boolean(qItem.id);
  const id = sanitizeId(qItem.id || `mcq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `customQuestions/${id}`;
  try {
    const cleanOptions = qItem.options.slice(0, 6).map((o) => o.slice(0, 400));
    const cleanIndices = qItem.correctIndices.slice(0, 6);
    if (isUpdate) {
      await updateDoc(doc(db, 'customQuestions', id), {
        moduleId: qItem.moduleId.slice(0, 128),
        track: qItem.track.slice(0, 80),
        questionType: qItem.questionType,
        difficulty: qItem.difficulty,
        topic: qItem.topic.slice(0, 120),
        prompt: qItem.prompt.slice(0, 2000),
        options: cleanOptions,
        correctIndices: cleanIndices,
        explanation: qItem.explanation.slice(0, 2500),
        published: qItem.published ?? true,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'customQuestions', id), {
        id,
        moduleId: qItem.moduleId.slice(0, 128),
        track: qItem.track.slice(0, 80),
        questionType: qItem.questionType,
        difficulty: qItem.difficulty,
        topic: qItem.topic.slice(0, 120),
        prompt: qItem.prompt.slice(0, 2000),
        options: cleanOptions,
        correctIndices: cleanIndices,
        explanation: qItem.explanation.slice(0, 2500),
        published: qItem.published ?? true,
        createdBy: qItem.createdBy,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return {
      id,
      moduleId: qItem.moduleId,
      track: qItem.track,
      questionType: qItem.questionType,
      difficulty: qItem.difficulty,
      topic: qItem.topic,
      prompt: qItem.prompt,
      options: cleanOptions,
      correctIndices: cleanIndices,
      explanation: qItem.explanation,
      isCustom: true,
    };
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function fetchCustomQuestions(isStaff: boolean): Promise<Question[]> {
  const path = 'customQuestions';
  try {
    const q = isStaff
      ? query(collection(db, path), limit(100))
      : query(collection(db, path), where('published', '==', true), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as Question), isCustom: true }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteCustomQuestion(questionId: string): Promise<void> {
  const path = `customQuestions/${questionId}`;
  try {
    await deleteDoc(doc(db, 'customQuestions', questionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveMockExam(
  exam: Omit<MockExamRecord, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<MockExamRecord> {
  const isUpdate = Boolean(exam.id);
  const id = sanitizeId(exam.id || `exam_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `mockExams/${id}`;
  try {
    if (isUpdate) {
      await updateDoc(doc(db, 'mockExams', id), {
        title: exam.title.slice(0, 160),
        certId: exam.certId.slice(0, 100),
        durationMinutes: exam.durationMinutes,
        passingScore: exam.passingScore,
        questionCount: exam.questionCount,
        published: exam.published,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'mockExams', id), {
        id,
        title: exam.title.slice(0, 160),
        certId: exam.certId.slice(0, 100),
        durationMinutes: exam.durationMinutes,
        passingScore: exam.passingScore,
        questionCount: exam.questionCount,
        published: exam.published,
        createdBy: exam.createdBy,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { ...exam, id };
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function fetchMockExams(isStaff: boolean): Promise<MockExamRecord[]> {
  const path = 'mockExams';
  try {
    const q = isStaff
      ? query(collection(db, path), limit(50))
      : query(collection(db, path), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as MockExamRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCertConfigOverride(cfg: Omit<CertConfigOverride, 'updatedAt'>): Promise<void> {
  const id = sanitizeId(cfg.id);
  const path = `certConfigs/${id}`;
  try {
    await setDoc(doc(db, 'certConfigs', id), {
      ...cfg,
      id,
      title: cfg.title.slice(0, 160),
      sectionsSummary: cfg.sectionsSummary.slice(0, 5000),
      active: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCertConfigOverrides(): Promise<CertConfigOverride[]> {
  const path = 'certConfigs';
  try {
    const q = query(collection(db, path), where('active', '==', true), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CertConfigOverride);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
