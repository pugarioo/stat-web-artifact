export interface QuizItem {
  statement: string
  answer: boolean
}

export interface LessonSection {
  id: string
  title: string
  type: 'bullets' | 'quiz' | 'text' | 'keyterms' | 'references'
  bullets?: string[]
  paragraphs?: string[]
  quiz?: QuizItem[]
  refs?: { author: string; title: string; publisher: string }[]
  terms?: { term: string; def: string }[]
}

export interface Lesson {
  id: string
  number: number
  title: string
  sections: LessonSection[]
}

export interface LessonsData {
  prelim: Lesson[]
  midterm: Lesson[]
  finals: Lesson[]
}
