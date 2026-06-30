import { prelimLessons } from './lessons-data'
import type { Lesson, LessonsData } from './types'

export type { Lesson, LessonsData, LessonSection, QuizItem } from './types'

export async function loadLessons(): Promise<LessonsData> {
  return { prelim: prelimLessons, midterm: [], finals: [] }
}
