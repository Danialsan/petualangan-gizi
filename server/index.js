// Server produksi: melayani folder dist/ + API scan. Jalankan: npm run build && npm start
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { scanMiddleware } from './scan.js'

// baca .env sederhana
try {
  for (const l of fs.readFileSync('.env', 'utf8').split('\n')) {
    const m = /^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/.exec(l)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
} catch { /* tidak ada .env */ }

const dist = path.resolve('dist')
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' }
const api = scanMiddleware(process.env)

http.createServer((req, res) => api(req, res, () => {
  let f = path.join(dist, decodeURIComponent((req.url || '/').split('?')[0]))
  if (!f.startsWith(dist) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(dist, 'index.html')
  res.setHeader('Content-Type', types[path.extname(f)] || 'application/octet-stream')
  fs.createReadStream(f).pipe(res)
})).listen(process.env.PORT || 8080, '0.0.0.0', () => console.log('Petualangan Gizi: http://localhost:' + (process.env.PORT || 8080)))
