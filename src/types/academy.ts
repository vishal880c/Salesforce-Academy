export type UserRole = 'student' | 'instructor' | 'super_admin';

export type TrackId =
  | 'fundamentals'
  | 'administrator'
  | 'developer'
  | 'lwc'
  | 'advanced'
  | 'prompt_builder';

export type QuestionDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type QuestionType =
  | 'multiple-choice'
  | 'multiple-select'
  | 'true-false'
  | 'scenario'
  | 'output'
  | 'debugging'
  | 'coding'
  | 'interview';

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  role: UserRole;
  status: 'active' | 'suspended';
  streakCount: number;
  lastActiveDate: string;
  dailyGoalMinutes: number;
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  completedLabIds: string[];
  bookmarks: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface InterviewQA {
  question: string;
  answer: string;
  level: 'Junior' | 'Mid' | 'Senior';
}

export interface SyntaxExample {
  title: string;
  language: 'apex' | 'soql' | 'sosl' | 'javascript' | 'html' | 'formula' | 'json' | 'bash';
  code: string;
  explanation: string;
}

export interface CurriculumModule {
  id: string;
  trackId: TrackId;
  trackTitle: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  introduction: string;
  objectives: string[];
  theory: string[];
  topicNotes: { heading: string; points: string[] }[];
  syntaxExamples: SyntaxExample[];
  realWorldScenario: {
    company: string;
    challenge: string;
    solution: string;
    outcome: string;
  };
  practicalDemo: string[];
  commonMistakes: string[];
  interviewQuestions: InterviewQA[];
  assignment: {
    title: string;
    instructions: string;
    expectedDeliverable: string;
  };
  assessmentTopics: string[];
}

export interface Question {
  id: string;
  moduleId: string;
  track: string;
  questionType: QuestionType;
  difficulty: QuestionDifficulty;
  topic: string;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
  isCustom?: boolean;
}

export interface PracticalLab {
  id: string;
  order: number;
  title: string;
  category: 'Declarative Admin' | 'Automation & Analytics' | 'Apex & SOQL' | 'Lightning Web Components';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  mode: 'schema-builder' | 'formula-validator' | 'security-matrix' | 'flow-designer' | 'code-validator';
  description: string;
  instructions: string[];
  expectedResult: string;
  hints: string[];
  starterInput: string;
  validationKeywords: string[];
  sampleSolution: string;
}

export interface GuidedProject {
  id: string;
  number: number;
  title: string;
  domain: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  summary: string;
  requirements: string[];
  dataModel: { objectName: string; fields: string[]; relationship: string }[];
  steps: { title: string; detail: string }[];
  codeExamples: { title: string; language: string; code: string }[];
  testingChecklist: string[];
  expectedOutput: string;
}

export interface CertificationSection {
  name: string;
  weightPercent: number;
  keyTopics: string[];
}

export interface CertificationPath {
  id: string;
  title: string;
  code: string;
  audience: string;
  passingScore: number;
  durationMinutes: number;
  questionCount: number;
  prerequisites: string;
  sections: CertificationSection[];
  relatedModuleIds: string[];
}

export interface QuizAttempt {
  id: string;
  userId: string;
  moduleId: string;
  examTitle: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  difficulty: string;
  durationSeconds: number;
  createdAt?: unknown;
}

export interface SubmissionRecord {
  id: string;
  userId: string;
  studentName: string;
  itemType: 'lab' | 'project' | 'assignment';
  itemId: string;
  itemTitle: string;
  codeOrNotes: string;
  status: 'submitted' | 'reviewed' | 'approved' | 'needs_revision';
  feedback: string;
  grade: number;
  reviewedBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CodeSnippetRecord {
  id: string;
  userId: string;
  title: string;
  language: 'apex' | 'soql' | 'sosl' | 'lwc';
  code: string;
  notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CertificateRecord {
  id: string;
  userId: string;
  studentName: string;
  trackId: string;
  trackTitle: string;
  scorePercent: number;
  issuedAt?: unknown;
}

export interface CourseRecord {
  id: string;
  title: string;
  track: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  published: boolean;
  instructorId: string;
  resourceLinks: string[];
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MockExamRecord {
  id: string;
  title: string;
  certId: string;
  durationMinutes: number;
  passingScore: number;
  questionCount: number;
  published: boolean;
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CertConfigOverride {
  id: string;
  title: string;
  passingScore: number;
  durationMinutes: number;
  sectionsSummary: string;
  active: boolean;
  updatedBy: string;
  updatedAt?: unknown;
}
