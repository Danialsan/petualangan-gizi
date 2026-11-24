// Efek suara & musik latar dibuat langsung dengan Web Audio API
// (tidak perlu file mp3, jadi tidak ada aset yang hilang).

let ctx = null
let musicGain = null
let musicTimer = null
let step = 0
let nextTime = 0
const cfg = { sfx: true }

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext
    if (!C) return null
    try {
      ctx = new C()
    } catch {
      return null
    }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

function tone(freq, { start = 0, dur = 0.2, type = 'sine', vol = 0.12, slideTo = null, dest = null } = {}) {
  const c = getCtx()
  if (!c) return
  const t0 = c.currentTime + Math.max(0, start)
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t0)
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g)
  g.connect(dest || c.destination)
  o.start(t0)
  o.stop(t0 + dur + 0.05)
}

export function setSfxEnabled(v) {
  cfg.sfx = !!v
}

const play = (fn) => () => {
  if (cfg.sfx) fn()
}

export const sfx = {
  click: play(() => {
    tone(660, { dur: 0.08, type: 'triangle', vol: 0.1 })
    tone(990, { start: 0.05, dur: 0.1, type: 'triangle', vol: 0.08 })
  }),
  pop: play(() => tone(420, { dur: 0.16, type: 'sine', vol: 0.14, slideTo: 880 })),
  whoosh: play(() => tone(300, { dur: 0.22, type: 'sine', vol: 0.06, slideTo: 700 })),
  success: play(() => {
    ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, { start: i * 0.1, dur: 0.28, type: 'triangle', vol: 0.12 }))
  }),
  star: play(() => {
    tone(1046.5, { dur: 0.15, type: 'triangle', vol: 0.1 })
    tone(1568, { start: 0.08, dur: 0.22, type: 'triangle', vol: 0.09 })
  }),
  // Suara lembut (bukan buzzer) untuk jawaban yang belum tepat.
  hint: play(() => {
    tone(440, { dur: 0.18, type: 'sine', vol: 0.09 })
    tone(392, { start: 0.14, dur: 0.26, type: 'sine', vol: 0.08 })
  }),
}

// ---- Musik latar: melodi kotak musik sederhana yang berulang ----
const MEL_A = [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880, 783.99, 659.25, 587.33, 523.25]
const MEL_B = [587.33, 698.46, 880, 698.46, 783.99, 698.46, 587.33, 523.25, 587.33, 783.99, 880, 1046.5, 880, 783.99, 659.25, 587.33]
const BASS = [130.81, 0, 196, 0, 220, 0, 174.61, 0, 130.81, 0, 196, 0, 196, 0, 130.81, 0]

function schedule() {
  const c = ctx
  if (!c || !musicGain) return
  while (nextTime < c.currentTime + 0.7) {
    const i = step % 16
    const mel = Math.floor(step / 16) % 2 === 0 ? MEL_A : MEL_B
    const when = nextTime - c.currentTime
    tone(mel[i], { start: when, dur: 0.55, type: 'triangle', vol: 0.5, dest: musicGain })
    if (BASS[i]) tone(BASS[i], { start: when, dur: 0.9, type: 'sine', vol: 0.55, dest: musicGain })
    step++
    nextTime += 0.32
  }
}

export function startMusic() {
  const c = getCtx()
  if (!c || musicTimer) return
  if (!musicGain) {
    musicGain = c.createGain()
    musicGain.connect(c.destination)
  }
  musicGain.gain.cancelScheduledValues(c.currentTime)
  musicGain.gain.setValueAtTime(0.0001, c.currentTime)
  musicGain.gain.exponentialRampToValueAtTime(0.07, c.currentTime + 1.2)
  nextTime = c.currentTime + 0.1
  schedule()
  musicTimer = setInterval(schedule, 250)
}

export function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer)
    musicTimer = null
  }
  if (ctx && musicGain) {
    musicGain.gain.cancelScheduledValues(ctx.currentTime)
    musicGain.gain.setValueAtTime(Math.max(musicGain.gain.value, 0.0001), ctx.currentTime)
    musicGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4)
  }
}
