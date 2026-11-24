import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

/** Deretan bintang (terisi = diperoleh). */
export function Stars({ n = 0, max = 3, size = 22, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${n} dari ${max} bintang`}>
      {Array.from({ length: max }, (_, i) => (
        <Star key={i} size={size} strokeWidth={2.2} fill={i < n ? '#FFD43B' : 'transparent'} color={i < n ? '#E8A400' : '#b6c4d6'} />
      ))}
    </span>
  )
}

/** Animasi bintang melesat. Letakkan di dalam elemen `relative`; ubah `trigger` untuk memicunya. */
export function StarBurst({ trigger, count = 10, big = false }) {
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (!trigger) return
    setLive(true)
    const t = setTimeout(() => setLive(false), 1100)
    return () => clearTimeout(t)
  }, [trigger])
  if (!live) return null
  const stars = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2
    const d = (big ? 190 : 120) + (i % 3) * 22
    return { dx: Math.cos(a) * d, dy: Math.sin(a) * d, s: 22 + (i % 3) * 9 }
  })
  return (
    <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true">
      {stars.map((s, i) => (
        <Star key={i} className="sb-star" size={s.s} strokeWidth={2} fill="#FFD43B" color="#F59F00" style={{ '--dx': `${s.dx}px`, '--dy': `${s.dy}px` }} />
      ))}
    </div>
  )
}
