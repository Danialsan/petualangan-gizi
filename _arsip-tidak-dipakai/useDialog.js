import { useCallback, useEffect, useRef, useState } from 'react'
import { speakLine } from '../lib/speech'

/**
 * Mengelola dialog karakter: menampilkan teks per kalimat, mengucapkannya
 * dengan Web Speech API, dan memberi tahu kapan karakter sedang "bicara".
 */
export function useDialog(lines, { pitch = 1.4, rate = 0.85, voice = true, autoPlay = false, gap = 450, onDone } = {}) {
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState('idle') // idle | playing | paused | done
  const [talking, setTalking] = useState(false)

  const token = useRef(0)
  const cancelRef = useRef(null)
  const gapTimer = useRef(null)
  const linesRef = useRef(lines)
  const optsRef = useRef({})
  linesRef.current = lines
  optsRef.current = { pitch, rate, voice, gap, onDone }

  const stop = useCallback(() => {
    token.current += 1
    clearTimeout(gapTimer.current)
    if (cancelRef.current) cancelRef.current()
    cancelRef.current = null
    setTalking(false)
  }, [])

  const playFrom = useCallback(
    (start = 0) => {
      stop()
      const my = token.current
      setStatus('playing')
      const run = (i) => {
        if (my !== token.current) return
        const L = linesRef.current
        if (i >= L.length) {
          setStatus('done')
          setTalking(false)
          optsRef.current.onDone && optsRef.current.onDone()
          return
        }
        setIndex(i)
        const o = optsRef.current
        cancelRef.current = speakLine(L[i], {
          pitch: o.pitch,
          rate: o.rate,
          voice: o.voice,
          onStart: () => my === token.current && setTalking(true),
          onEnd: () => {
            if (my !== token.current) return
            setTalking(false)
            gapTimer.current = setTimeout(() => run(i + 1), optsRef.current.gap)
          },
        })
      }
      // jeda kecil agar cancel sebelumnya selesai
      gapTimer.current = setTimeout(() => run(start), 80)
    },
    [stop],
  )

  const pause = useCallback(() => {
    stop()
    setStatus('paused')
  }, [stop])

  useEffect(() => {
    setIndex(0)
    setStatus('idle')
    if (autoPlay) playFrom(0)
    return stop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines])

  return {
    index,
    line: lines[index] ?? '',
    status,
    talking,
    playing: status === 'playing',
    total: lines.length,
    play: () => playFrom(status === 'paused' ? index : 0),
    replay: () => playFrom(0),
    jump: (i) => playFrom(i),
    pause,
    stop,
  }
}
