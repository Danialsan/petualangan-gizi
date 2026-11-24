import { useState, useRef, useCallback, useEffect } from 'react'
import { music } from './audioEngine'

// Hook narasi suara berbahasa Indonesia memakai Web Speech API (speechSynthesis).
// Bila browser tidak mendukung / tidak ada suara, narasi tetap berjalan dengan
// penghitung waktu: teks dialog muncul dan mulut karakter tetap bergerak.
const keepAlive = [] // cegah utterance dibuang GC (bug Chrome)

export default function useSpeech() {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
  const supported = !!synth && typeof SpeechSynthesisUtterance !== 'undefined'
  const [speaking, setSpeaking] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hasIdVoice, setHasIdVoice] = useState(false)
  const voiceRef = useRef(null)
  const token = useRef(0)
  const idx = useRef(0)
  const linesRef = useRef([])
  const optsRef = useRef({})
  const timers = useRef([])

  useEffect(() => {
    if (!supported) return
    const pick = () => {
      const vs = synth.getVoices()
      const v = vs.find((x) => /^id(-|_)?ID/i.test(x.lang)) || vs.find((x) => /^id/i.test(x.lang)) || vs.find((x) => /indonesia/i.test(x.name))
      voiceRef.current = v || null
      setHasIdVoice(!!v)
    }
    pick()
    synth.addEventListener?.('voiceschanged', pick)
    return () => synth.removeEventListener?.('voiceschanged', pick)
  }, [supported, synth])

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.current.push(t); return t }

  const finishAll = useCallback((my) => {
    if (my !== token.current) return
    setSpeaking(false)
    music.duck(false)
    optsRef.current.onEnd?.()
  }, [])

  const speakLine = useCallback((text, my, done) => {
    const o = optsRef.current
    const fallback = () => later(() => my === token.current && done(), Math.max(1600, text.length * 75))
    if (!supported) return fallback()
    let started = false
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'id-ID'
    if (voiceRef.current) u.voice = voiceRef.current
    u.rate = o.rate ?? 0.9
    u.pitch = o.pitch ?? 1.5
    u.volume = 1
    keepAlive.push(u)
    if (keepAlive.length > 20) keepAlive.shift()
    u.onstart = () => { started = true }
    u.onend = () => { started = true; if (my === token.current) done() }
    u.onerror = () => { if (my === token.current) { started = true; done() } }
    try { synth.speak(u) } catch { return fallback() }
    // jaga-jaga bila browser memblokir suara: pakai penghitung waktu
    later(() => {
      if (my === token.current && !started) {
        try { synth.cancel() } catch { /* abaikan */ }
        fallback()
      }
    }, 2500)
  }, [supported, synth])

  const run = useCallback((my) => {
    if (my !== token.current) return
    const i = idx.current
    const lines = linesRef.current
    if (i >= lines.length) return finishAll(my)
    optsRef.current.onLine?.(i, lines[i])
    speakLine(lines[i].t, my, () => {
      if (my !== token.current) return
      idx.current = i + 1
      later(() => run(my), 420)
    })
  }, [speakLine, finishAll])

  const stop = useCallback(() => {
    token.current++
    clearTimers()
    if (supported) { try { synth.cancel() } catch { /* abaikan */ } }
    setSpeaking(false)
    setPaused(false)
    music.duck(false)
  }, [supported, synth])

  const play = useCallback((lines, opts = {}) => {
    token.current++
    const my = token.current
    clearTimers()
    if (supported) { try { synth.cancel() } catch { /* abaikan */ } }
    linesRef.current = lines
    optsRef.current = opts
    idx.current = opts.start || 0
    setPaused(false)
    setSpeaking(true)
    music.duck(true)
    // beri jeda singkat agar cancel() selesai
    later(() => run(my), 120)
  }, [supported, synth, run])

  const pause = useCallback(() => {
    if (!speaking) return
    token.current++
    clearTimers()
    if (supported) { try { synth.cancel() } catch { /* abaikan */ } }
    setSpeaking(false)
    setPaused(true)
    music.duck(false)
  }, [speaking, supported, synth])

  const resume = useCallback(() => {
    if (!paused) return
    play(linesRef.current, { ...optsRef.current, start: idx.current })
  }, [paused, play])

  useEffect(() => () => { token.current++; clearTimers(); if (supported) { try { synth.cancel() } catch { /* abaikan */ } } music.duck(false) }, [supported, synth])

  return { play, pause, resume, stop, speaking, paused, supported, hasIdVoice }
}
