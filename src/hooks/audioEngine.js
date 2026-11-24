// Efek suara & musik latar sederhana, dibuat langsung dengan Web Audio API
// (tanpa file audio eksternal, jadi selalu tersedia walau tanpa internet).

let ctx = null
let master = null
let musicGain = null
let sfxEnabled = true
let musicEnabled = false
let timer = null
let step = 0
let nextTime = 0
let ducked = false

function ac() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.9
    master.connect(ctx.destination)
    musicGain = ctx.createGain()
    musicGain.gain.value = 0.5
    musicGain.connect(master)
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, t, dur, { type = 'sine', vol = 0.18, to = master } = {}) {
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(vol, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(to)
  o.start(t)
  o.stop(t + dur + 0.05)
}

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)

export const sfx = {
  enable(v) { sfxEnabled = v },
  click() { if (!sfxEnabled || !ac()) return; const t = ctx.currentTime; tone(660, t, 0.09, { type: 'triangle', vol: 0.16 }); tone(880, t + 0.05, 0.1, { type: 'triangle', vol: 0.12 }) },
  pop() { if (!sfxEnabled || !ac()) return; const t = ctx.currentTime; tone(420, t, 0.12, { type: 'sine', vol: 0.2 }); tone(760, t + 0.06, 0.14, { type: 'sine', vol: 0.15 }) },
  correct() { if (!sfxEnabled || !ac()) return; const t = ctx.currentTime; [72, 76, 79, 84].forEach((m, i) => tone(hz(m), t + i * 0.09, 0.28, { type: 'triangle', vol: 0.2 })) },
  oops() { if (!sfxEnabled || !ac()) return; const t = ctx.currentTime; tone(hz(67), t, 0.18, { type: 'sine', vol: 0.15 }); tone(hz(64), t + 0.14, 0.26, { type: 'sine', vol: 0.12 }) },
  star() { if (!sfxEnabled || !ac()) return; const t = ctx.currentTime; [84, 88, 91, 96].forEach((m, i) => tone(hz(m), t + i * 0.07, 0.35, { type: 'sine', vol: 0.12 })) },
  whoosh() { if (!sfxEnabled || !ac()) return; const t = ctx.currentTime; tone(300, t, 0.18, { type: 'sawtooth', vol: 0.04 }); tone(520, t + 0.05, 0.18, { type: 'sawtooth', vol: 0.03 }) },
}

// --- Musik latar: melodi pentatonik ceria (C mayor) yang berulang ---
const MELODY = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 76, 74]
const BASS = [48, 48, 55, 55, 53, 53, 55, 55]
const BPM = 104

function scheduler() {
  if (!ctx || !musicEnabled) return
  const spb = 60 / BPM / 2 // delapan not per ketuk
  while (nextTime < ctx.currentTime + 0.4) {
    const i = step % MELODY.length
    if (i % 2 === 0 || i % 4 === 3) tone(hz(MELODY[i]), nextTime, spb * 1.6, { type: 'triangle', vol: 0.1, to: musicGain })
    if (step % 2 === 0) tone(hz(BASS[(step / 2) % BASS.length]), nextTime, spb * 1.8, { type: 'sine', vol: 0.13, to: musicGain })
    if (step % 4 === 0) tone(hz(96), nextTime, 0.05, { type: 'square', vol: 0.012, to: musicGain })
    nextTime += spb
    step++
  }
}

export const music = {
  start() {
    musicEnabled = true
    if (!ac()) return
    if (timer) return
    nextTime = ctx.currentTime + 0.1
    timer = setInterval(scheduler, 120)
  },
  stop() {
    musicEnabled = false
    if (timer) { clearInterval(timer); timer = null }
  },
  // turunkan volume musik saat karakter berbicara
  duck(v) {
    ducked = v
    if (musicGain && ctx) musicGain.gain.setTargetAtTime(v ? 0.12 : 0.5, ctx.currentTime, 0.15)
  },
  get isDucked() { return ducked },
}

// Membuka audio setelah gestur pertama pengguna (kebijakan browser)
export function unlockAudio() { ac() }
