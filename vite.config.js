import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { scanMiddleware } from './server/scan.js'

// API fitur SCAN berjalan di server dev & preview yang sama (npm run dev / preview).
// ANTHROPIC_API_KEY dibaca dari file .env dan tidak pernah masuk ke kode browser.
const api = (env) => ({
  name: 'gizi-scan-api',
  configureServer: (s) => { s.middlewares.use(scanMiddleware(env)) },
  configurePreviewServer: (s) => { s.middlewares.use(scanMiddleware(env)) },
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return { plugins: [react(), api(env)] }
})
