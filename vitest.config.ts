import path from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      // Die virtuellen Module baut sonst das Vite-Plugin; im Test genügen leere Stubs.
      'virtual:content-index': path.resolve(import.meta.dirname, 'src/__tests__/stubs/content-index.ts'),
      'virtual:search-docs': path.resolve(import.meta.dirname, 'src/__tests__/stubs/search-docs.ts'),
    },
  },
  test: { environment: 'node', include: ['src/__tests__/**/*.test.ts'] },
})
