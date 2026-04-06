import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANTE: o "base" precisa ser o nome exato do seu repositório no GitHub
export default defineConfig({
  plugins: [react()],
  base: '/lolla-insights-2026/',
})
