export interface CourseLessonDefinition {
  term: string;
  definition: string;
}

export interface CourseLessonError {
  error: string;
  solution: string;
}

export interface CourseLessonInterviewQA {
  question: string;
  answer: string;
}

export interface CourseLessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseCodeBlock {
  title: string;
  language: 'prompt' | 'apex' | 'json' | 'bash' | 'html';
  code: string;
  caption: string;
}

export interface CourseLesson {
  id: string;
  moduleId: string;
  moduleNumber: number;
  lessonNumber: number;
  title: string;
  estimatedMinutes: number;
  summary: string;
  definitions: CourseLessonDefinition[];
  detailedExplanation: string[];
  realWorldExample: {
    company: string;
    scenario: string;
    outcome: string;
  };
  stepByStepInstructions: string[];
  diagramHighlight: string;
  codeBlocks: CourseCodeBlock[];
  commonErrors: CourseLessonError[];
  interviewQAs: CourseLessonInterviewQA[];
  quiz: CourseLessonQuizQuestion[];
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  lessons: CourseLesson[];
}
