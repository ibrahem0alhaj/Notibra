import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  base: './',
  plugins: [react(), tailwind()],
  // Keep the growing bilingual bank in a separate, eagerly imported local asset.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: { groups: [{ name: 'history', test: /[/\\]src[/\\](content|domain)[/\\]/ }] },
      },
    },
  },
})
