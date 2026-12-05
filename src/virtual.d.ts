declare module 'virtual:content-index' {
  import type { SectionInfo } from './content/types'
  export const sections: Record<string, SectionInfo[]>
}
declare module 'virtual:search-docs' {
  export const docs: { id: string; chapterId: string; sectionId: string; sectionTitle: string; text: string }[]
}
