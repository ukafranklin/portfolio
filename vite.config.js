import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run build` → normal site for Vercel/Netlify.
// `npm run build:preview` → self-contained preview with relative paths and in-memory routing.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'preview' ? './' : '/',
  build: mode === 'preview' ? { outDir: 'dist-preview' } : {},
}))
