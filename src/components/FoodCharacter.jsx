import { useId, useState, useCallback } from 'react'
import { shapes, defaultColors } from './characterShapes'
import { getFood } from '../data/foods'
import { sfx } from '../hooks/audioEngine'

/**
 * Karakter makanan (SVG prosedural bergaya 3D) dengan wajah, tangan, dan kaki.
 * Props:
 *  id        - id karakter (id makanan, 'air', atau 'gizi')
 *  speaking  - animasi mulut berbicara
 *  wave      - melambaikan tangan
 *  jump      - melompat
 *  point     - menunjuk (tangan kanan terangkat ke samping)
 *  still     - tanpa animasi idle
 *  clickable - klik karakter => melompat + suara
 */
export default function FoodCharacter({
  id, size = 200, speaking = false, wave = false, jump = false, point = false,
  still = false, clickable = false, wow = false, className = '', style,
}) {
  const uid = useId().replace(/:/g, '')
  const [tap, setTap] = useState(false)
  const food = getFood(id)
  const c = food?.warna || defaultColors
  const shape = (shapes[food?.model || id] || shapes.gizi)(c, uid)
  const { face, arms, legs } = shape
  const armColor = c.gelap
  const jumping = jump || tap

  const onTap = useCallback(() => {
    if (!clickable) return
    sfx.pop()
    setTap(true)
    setTimeout(() => setTap(false), 750)
  }, [clickable])

  const shoulderL = [arms.lx, arms.y]
  const shoulderR = [arms.rx, arms.y]

  return (
    <div
      className={`inline-block select-none ${clickable ? 'cursor-pointer' : ''} ${className}`}
      style={{ width: size, height: size * 1.3, ...style }}
      onClick={onTap}
      role={clickable ? 'button' : 'img'}
      aria-label={food ? `Karakter ${food.nama}` : 'Karakter'}
    >
      <div className={`w-full h-full ${jumping ? 'anim-jump' : still ? '' : 'anim-bob'}`}>
        <svg viewBox="0 0 200 260" width="100%" height="100%" style={{ overflow: 'visible' }}>
          <defs>{shape.defs}</defs>
          {/* bayangan lantai */}
          <ellipse cx="100" cy="246" rx="58" ry="9" fill="#000" opacity=".16" className={jumping ? 'anim-shadow' : ''} />

          {/* kaki */}
          {[-1, 1].map((d) => {
            const x = 100 + d * legs.gap
            return (
              <g key={d}>
                <path d={`M${x} ${legs.y - 6} L${x + d * 2} 232`} stroke={armColor} strokeWidth="11" strokeLinecap="round" />
                <ellipse cx={x + d * 6} cy="238" rx="15" ry="8" fill="#fff" stroke="#00000026" strokeWidth="1.5" />
                <ellipse cx={x + d * 6 - 3} cy="235" rx="6" ry="2.5" fill="#fff" opacity=".9" />
              </g>
            )
          })}

          {/* tubuh */}
          {shape.body}

          {/* tangan kiri */}
          <g style={{ transformOrigin: `${shoulderL[0]}px ${shoulderL[1]}px` }} className={wave ? 'arm-wave-l' : ''}>
            <path d={`M${shoulderL[0]} ${shoulderL[1]} L${shoulderL[0] - 30} ${shoulderL[1] + 28}`} stroke={armColor} strokeWidth="10" strokeLinecap="round" />
            <circle cx={shoulderL[0] - 33} cy={shoulderL[1] + 31} r="12" fill="#fff" stroke="#00000026" strokeWidth="1.5" />
            <circle cx={shoulderL[0] - 37} cy={shoulderL[1] + 27} r="4" fill="#fff" stroke="#00000018" />
          </g>
          {/* tangan kanan */}
          <g style={{ transformOrigin: `${shoulderR[0]}px ${shoulderR[1]}px`, transition: 'transform .45s cubic-bezier(.3,1.5,.5,1)', transform: point ? 'rotate(-100deg)' : undefined }} className={wave && !point ? 'arm-wave-r' : ''}>
            <path d={`M${shoulderR[0]} ${shoulderR[1]} L${shoulderR[0] + 30} ${shoulderR[1] + 28}`} stroke={armColor} strokeWidth="10" strokeLinecap="round" />
            <circle cx={shoulderR[0] + 33} cy={shoulderR[1] + 31} r="12" fill="#fff" stroke="#00000026" strokeWidth="1.5" />
            <circle cx={shoulderR[0] + 37} cy={shoulderR[1] + 27} r="4" fill="#fff" stroke="#00000018" />
          </g>

          {/* wajah */}
          <g transform={`translate(${face.x} ${face.y}) scale(${face.s})`}>
            <Face speaking={speaking} wow={wow} />
          </g>
        </svg>
      </div>
    </div>
  )
}

function Eye({ x }) {
  return (
    <g className="eye-blink" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
      <ellipse cx={x} cy="0" rx="12.5" ry="14.5" fill="#fff" stroke="#00000022" strokeWidth="1.2" />
      <circle cx={x + 1} cy="1.5" r="8.4" fill="#8A4B1F" />
      <circle cx={x + 1} cy="1.5" r="5.4" fill="#1B1210" />
      <circle cx={x + 4} cy="-2.6" r="3" fill="#fff" />
      <circle cx={x - 2} cy="5" r="1.4" fill="#fff" opacity=".8" />
    </g>
  )
}

function Face({ speaking, wow }) {
  return (
    <g>
      <Eye x={-21} />
      <Eye x={21} />
      <ellipse cx="-38" cy="16" rx="7" ry="4.6" fill="#FF7A90" opacity=".5" />
      <ellipse cx="38" cy="16" rx="7" ry="4.6" fill="#FF7A90" opacity=".5" />
      {speaking ? (
        <g transform="translate(0 20)">
          <g className="mouth-talk" style={{ transformBox: 'fill-box', transformOrigin: 'center top' }}>
            <path d="M-11 0 Q0 -3 11 0 Q10 16 0 16 Q-10 16 -11 0Z" fill="#7A1F2B" />
            <ellipse cx="0" cy="12" rx="6" ry="3.4" fill="#FF8FA3" />
          </g>
        </g>
      ) : wow ? (
        <ellipse cx="0" cy="26" rx="6" ry="8" fill="#7A1F2B" />
      ) : (
        <path d="M-12 22 Q0 36 12 22" stroke="#7A1F2B" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      )}
    </g>
  )
}
