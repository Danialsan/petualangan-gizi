import { useEffect } from 'react'
import { Star } from 'lucide-react'
import { sfx } from '../hooks/audioEngine'

// Animasi bintang berhamburan saat anak menjawab benar.
export default function StarBurst({ show, onDone, count = 16 }) {
  useEffect(() => {
    if (!show) return
    sfx.star()
    const t = setTimeout(() => onDone?.(), 1400)
    return () => clearTimeout(t)
  }, [show, onDone])
  if (!show) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2
        const d = 120 + (i % 3) * 60
        return (
          <Star
            key={i}
            className="star-fly absolute"
            size={34 + (i % 3) * 12}
            fill={['#FFD43B', '#FF9F43', '#FF6B81', '#5FCB6B'][i % 4]}
            stroke="#fff"
            strokeWidth={1.5}
            style={{ '--tx': `${Math.cos(a) * d}px`, '--ty': `${Math.sin(a) * d}px`, animationDelay: `${(i % 4) * 0.04}s` }}
          />
        )
      })}
    </div>
  )
}
