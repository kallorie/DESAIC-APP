/** Data model for all learning content. Content lives in /content, code in /src. */

export interface SyllabusNode {
  id: string
  title: string
  /** EDAIC Part I paper the topic mainly belongs to: A = basic sciences, B = clinical. */
  paper?: 'A' | 'B'
  children?: SyllabusNode[]
}

export interface SourceRef {
  /** Short key of a source, see SOURCES in content/sources.ts. */
  book: string
  /** Chapter of a book, or the title of the article for a web source. */
  chapter: string
  /** Pages in a book. Web sources carry a url instead. */
  pages?: string
  /** Deep link to the article used, for web sources. */
  url?: string
}

export interface ChapterMeta {
  /** Folder name below content/chapters, stable forever: progress is keyed by it. */
  id: string
  title: string
  summary: string
  /** Leaf ids of the syllabus this chapter covers. */
  syllabus: string[]
  sources: SourceRef[]
  /** Rough reading time in minutes: running text and figures only. */
  minutes: number
  /** Extra time in minutes for the chapter's questions and flashcards, counted separately. */
  practiceMinutes: number
  /** Bump when the content changes substantially. */
  version: number
}

/** EDAIC Multiple True/False: a stem with (usually) five independent statements. */
export interface MtfQuestion {
  id: string
  type: 'mtf'
  stem: string
  items: { text: string; correct: boolean; explanation: string }[]
}

/** EDAIC Type A / Single Best Answer: one stem, several options, exactly one best answer. */
export interface SbaQuestion {
  id: string
  type: 'sba'
  stem: string
  options: string[]
  answer: number
  explanation: string
}

export type Question = MtfQuestion | SbaQuestion

export interface Flashcard {
  id: string
  front: string
  back: string
}

export interface SectionInfo {
  id: string
  title: string
}

export interface Chapter extends ChapterMeta {
  sections: SectionInfo[]
}
