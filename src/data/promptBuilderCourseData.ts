export type {
  CourseCodeBlock,
  CourseLesson,
  CourseLessonDefinition,
  CourseLessonError,
  CourseLessonInterviewQA,
  CourseLessonQuizQuestion,
  CourseModule,
} from './promptBuilderCourseTypes';

import { CourseLesson, CourseModule } from './promptBuilderCourseTypes';
import { PROMPT_BUILDER_MODULES_PART1 } from './promptBuilderCoursePart1';
import { PROMPT_BUILDER_MODULES_PART2 } from './promptBuilderCoursePart2';

export const PROMPT_BUILDER_COURSE_MODULES: CourseModule[] = [
  ...PROMPT_BUILDER_MODULES_PART1,
  ...PROMPT_BUILDER_MODULES_PART2,
];

export const ALL_COURSE_LESSONS: CourseLesson[] = PROMPT_BUILDER_COURSE_MODULES.flatMap(
  (module) => module.lessons
);
