import { LessonContent } from '../../types/dsa';
import { FUNDAMENTALS_AND_ARRAYS_LESSONS } from './fundamentalsAndArrays';
import { SEARCHING_LESSONS } from './searching';
import { SORTING_LESSONS } from './sorting';
import { COMPLEXITY_LESSONS } from './complexity';

export const BEGINNER_LESSONS: Record<string, LessonContent> = {
  ...FUNDAMENTALS_AND_ARRAYS_LESSONS,
  ...SEARCHING_LESSONS,
  ...SORTING_LESSONS,
  ...COMPLEXITY_LESSONS,
};

export function getLessonContent(topicId: string): LessonContent | undefined {
  return BEGINNER_LESSONS[topicId];
}
