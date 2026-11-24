import { memo, useEffect, useRef, useState } from 'react'
import { backgrounds } from '../data/backgrounds'

// Latar "dunia dalam tubuh" — 12 lingkungan berbeda, digambar dengan SVG berlapis
// (gradien, bayangan, partikel melayang). Dibuat ramah anak: bulat, cerah, tidak menyeramkan.
// Objek utama (organ) berada di titik jangkar yang menyesuaikan layar lebar / tinggi.

const rnd = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x) }

const CFG = {
  pencernaan: { bg: ['#FFE3D1', '#FFB9BE'], p: 'bolt', n: 14 },
  otot: { bg: ['#FFD0D8', '#FF8496'], p: 'protein', n: 14 },
  jaringan: { bg: ['#EBDDFF', '#C9A8F2'], p: 'protein', n: 12 },
  tumbuh: { bg: ['#D2F7DD', '#7EDDB0'], p: 'star', n: 12 },
  mata: { bg: ['#CDEBFF', '#8ED0F7'], p: 'light', n: 12 },
  darah: { bg: ['#FFA3A3', '#C93C4C'], p: 'o2', n: 12 },
  usus: { bg: ['#FFF6B8', '#C7E86B'], p: 'bacteria', n: 12 },
  jantung: { bg: ['#FFD0DB', '#FF8FAB'], p: 'heart', n: 12 },
  imun: { bg: ['#D2F4FF', '#8EE0E6'], p: 'shieldp', n: 12 },
  tulang: { bg: ['#D6ECFF', '#9ECFF8'], p: 'calcium', n: 14 },
  otak: { bg: ['#E8DEFF', '#B9A6FF'], p: 'bulb', n: 12 },
  air: { bg: ['#CDF3FF', '#5EC8F5'], p: 'drop', n: 16 },
}

/* ---------------- partikel ---------------- */
function Particle({ type, s = 1 }) {
  switch (type) {
    case 'bolt':
      return <g transform={`scale(${s})`}><path d="M2 -14 L-8 2 H-1 L-4 14 L9 -3 H2Z" fill="#FFD43B" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" /></g>
    case 'protein':
      return <g transform={`scale(${s})`}><path d="M0 -12 L11 -6 V6 L0 12 L-11 6 V-6Z" fill="#C77DFF" stroke="#8E44D8" strokeWidth="2" /><path d="M-5 -4 L0 -7 L5 -4" stroke="#fff" strokeOpacity=".7" strokeWidth="2" fill="none" strokeLinecap="round" /></g>
    case 'star':
      return <g transform={`scale(${s})`}><path d="M0 -13 L4 -4 L13 -3 L6 4 L8 13 L0 8 L-8 13 L-6 4 L-13 -3 L-4 -4Z" fill="#FFE066" stroke="#F5B301" strokeWidth="2" strokeLinejoin="round" /></g>
    case 'light':
      return <g transform={`scale(${s})`}><circle r="14" fill="#FFF7B0" opacity=".35" /><circle r="7" fill="#FFF7B0" opacity=".9" /></g>
    case 'o2':
      return <g transform={`scale(${s})`}><circle r="13" fill="#CFF1FF" stroke="#7CCBF2" strokeWidth="2" opacity=".95" /><text textAnchor="middle" y="4" fontSize="11" fontWeight="700" fill="#1E7FC4" fontFamily="Fredoka, sans-serif">O₂</text></g>
    case 'bacteria':
      return <g transform={`scale(${s})`}><ellipse rx="13" ry="9" fill="#8EDB5B" stroke="#4CA82B" strokeWidth="2" /><circle cx="-4" cy="-1" r="1.6" fill="#234" /><circle cx="4" cy="-1" r="1.6" fill="#234" /><path d="M-3 3 Q0 6 3 3" stroke="#234" strokeWidth="1.5" fill="none" strokeLinecap="round" /></g>
    case 'heart':
      return <g transform={`scale(${s})`}><path d="M0 11 C-14 0 -12 -12 -5 -12 C-2 -12 0 -9 0 -9 C0 -9 2 -12 5 -12 C12 -12 14 0 0 11Z" fill="#FF5D7A" stroke="#D63A5A" strokeWidth="2" strokeLinejoin="round" /></g>
    case 'shieldp':
      return <g transform={`scale(${s})`}><path d="M0 -13 L11 -8 V2 C11 9 5 13 0 15 C-5 13 -11 9 -11 2 V-8Z" fill="#7CE0F0" stroke="#29A9C4" strokeWidth="2" strokeLinejoin="round" /><path d="M-4 1 L-1 5 L5 -3" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    case 'calcium':
      return <g transform={`scale(${s})`}><path d="M0 -15 Q2 -2 15 0 Q2 2 0 15 Q-2 2 -15 0 Q-2 -2 0 -15Z" fill="#fff" stroke="#8CC8F5" strokeWidth="2" /><text textAnchor="middle" y="4" fontSize="8" fontWeight="700" fill="#3B82F6" fontFamily="Fredoka, sans-serif">Ca</text></g>
    case 'bulb':
      return <g transform={`scale(${s})`}><circle cy="-3" r="9" fill="#FFE066" stroke="#F5B301" strokeWidth="2" /><rect x="-4" y="5" width="8" height="6" rx="2" fill="#B9A6FF" stroke="#7B5CE0" strokeWidth="1.5" /></g>
    case 'drop':
      return <g transform={`scale(${s})`}><path d="M0 -13 C0 -13 11 0 11 6 C11 12 6 14 0 14 C-6 14 -11 12 -11 6 C-11 0 0 -13 0 -13Z" fill="#7BD3FF" stroke="#2FA6E8" strokeWidth="2" /><path d="M-5 2 Q-4 -3 -1 -6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" /></g>
    default:
      return <circle r="6" fill="#fff" opacity=".7" />
  }
}

function Particles({ type, n }) {
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = 30 + rnd(i, 1) * 740
        const y = 30 + rnd(i, 2) * 440
        const s = 0.8 + rnd(i, 3) * 1.1
        const dur = 4 + rnd(i, 4) * 5
        const del = -rnd(i, 5) * 6
        const dx = (rnd(i, 6) - 0.5) * 70
        const dy = (rnd(i, 7) - 0.5) * 70
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="particle" style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, animationDuration: `${dur}s`, animationDelay: `${del}s` }}>
              <Particle type={type} s={s} />
            </g>
          </g>
        )
      })}
    </g>
  )
}

/* ---------------- sel darah dengan wajah ---------------- */
function RBC({ x, y, s = 1, dur = 7, del = 0, face = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="particle" style={{ '--dx': '40px', '--dy': '-18px', animationDuration: `${dur}s`, animationDelay: `${del}s` }}>
        <ellipse rx="46" ry="42" fill="url(#rbcg)" stroke="#B3283A" strokeWidth="2.5" />
        <ellipse rx="26" ry="22" fill="#D9475A" opacity=".55" />
        {face && (
          <g>
            <ellipse cx="-13" cy="-4" rx="6" ry="7" fill="#fff" /><circle cx="-12" cy="-3" r="3.4" fill="#2A1612" /><circle cx="-11" cy="-4.5" r="1.2" fill="#fff" />
            <ellipse cx="13" cy="-4" rx="6" ry="7" fill="#fff" /><circle cx="14" cy="-3" r="3.4" fill="#2A1612" /><circle cx="15" cy="-4.5" r="1.2" fill="#fff" />
            <path d="M-8 12 Q0 20 8 12" stroke="#7A1F2B" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
        )}
      </g>
    </g>
  )
}

/* ---------------- dekorasi per jenis (isi layar penuh) ---------------- */
const wave = (y, amp, ph = 0) => `M-40 ${y} Q80 ${y - amp} 200 ${y + ph} T440 ${y} T680 ${y + ph} T920 ${y}`

function Scene({ type, anchor }) {
  const [ax, ay] = anchor
  switch (type) {
    case 'pencernaan':
      return (
        <g>
          <defs>
            <radialGradient id="stom" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#FFB3BC" /><stop offset="1" stopColor="#F0707F" /></radialGradient>
          </defs>
          {/* usus melingkar */}
          <path d="M-20 440 C100 380 160 480 280 430 S440 390 540 440 S700 480 840 410" stroke="#D95F72" strokeWidth="64" strokeLinecap="round" fill="none" />
          <path d="M-20 440 C100 380 160 480 280 430 S440 390 540 440 S700 480 840 410" stroke="#FF9AA8" strokeWidth="52" strokeLinecap="round" fill="none" />
          <path d="M-20 436 C100 376 160 476 280 426 S440 386 540 436 S700 476 840 406" stroke="#FFD0D6" strokeWidth="9" strokeLinecap="round" fill="none" opacity=".7" strokeDasharray="2 22" />
          <path d="M-20 90 C80 40 140 150 260 100 S380 40 440 110" stroke="#F58A9A" strokeWidth="40" strokeLinecap="round" fill="none" opacity=".55" />
          {/* lambung ramah */}
          <g transform={`translate(${ax} ${ay})`}>
            <g className="organ-breathe">
              <path d="M-90 -50 C-40 -90 60 -80 90 -20 C120 40 70 90 10 80 C-20 75 -10 40 -50 30 C-90 20 -110 -20 -90 -50Z" fill="url(#stom)" stroke="#D95F72" strokeWidth="4" />
              <path d="M-60 -48 Q-20 -70 20 -60" stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" opacity=".55" />
              <circle cx="20" cy="-10" r="6" fill="#3A1C24" /><circle cx="50" cy="-6" r="6" fill="#3A1C24" />
              <path d="M24 12 Q36 24 48 14" stroke="#3A1C24" strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
          </g>
        </g>
      )
    case 'otot':
      return (
        <g>
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={i}>
              <path d={wave(20 + i * 56, 26, (i % 2) * 14)} stroke={['#E8506A', '#FF6B81', '#D93F5C'][i % 3]} strokeWidth="46" fill="none" />
              <path d={wave(20 + i * 56, 26, (i % 2) * 14)} stroke="#fff" strokeOpacity=".28" strokeWidth="46" fill="none" strokeDasharray="3 16" />
              <path d={wave(8 + i * 56, 26, (i % 2) * 14)} stroke="#fff" strokeOpacity=".22" strokeWidth="6" strokeLinecap="round" fill="none" />
            </g>
          ))}
          <g transform={`translate(${ax} ${ay})`}>
            <g className="organ-breathe">
              <path d="M-80 20 C-90 -40 -30 -70 30 -60 C80 -52 96 -20 84 20 C70 56 20 70 -30 60 C-60 54 -76 44 -80 20Z" fill="#FF8396" stroke="#C83A52" strokeWidth="4" />
              <path d="M-60 10 Q0 -20 60 6 M-56 36 Q0 8 62 34" stroke="#fff" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" fill="none" />
            </g>
          </g>
        </g>
      )
    case 'jaringan':
      return (
        <g>
          {Array.from({ length: 30 }).map((_, i) => {
            const col = i % 6, row = Math.floor(i / 6)
            const x = col * 150 - 20 + (row % 2) * 75, y = row * 108 - 10
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="62" fill={['#F7B6D9', '#F4A6D0', '#FBC7E2'][i % 3]} stroke="#E27BB6" strokeWidth="3" opacity=".85" />
                <circle cx={x + 6} cy={y + 4} r="17" fill="#B45FA5" /><circle cx={x + 1} cy={y - 1} r="5" fill="#fff" opacity=".5" />
              </g>
            )
          })}
          <g transform={`translate(${ax} ${ay})`}>
            {[[-50, 20], [0, -30], [50, 20], [0, 60]].map(([x, y], i) => (
              <g key={i} className="particle" style={{ '--dx': '0px', '--dy': '-10px', animationDuration: `${2.4 + i * 0.4}s` }}>
                <rect x={x - 24} y={y - 24} width="48" height="48" rx="10" fill={['#FFD166', '#7BD3FF', '#9BE79F', '#FF9AA2'][i]} stroke="#fff" strokeWidth="4" />
              </g>
            ))}
          </g>
        </g>
      )
    case 'tumbuh':
      return (
        <g>
          <path d="M-20 470 Q200 420 400 470 T820 440 V520 H-20Z" fill="#59C48D" opacity=".6" />
          <g transform={`translate(${ax} ${ay})`}>
            <rect x="-14" y="-130" width="28" height="270" rx="10" fill="#FFE08A" stroke="#E8A800" strokeWidth="4" />
            {Array.from({ length: 12 }).map((_, i) => <line key={i} x1="-14" x2={i % 2 ? 0 : 8} y1={-110 + i * 21} y2={-110 + i * 21} stroke="#B07A00" strokeWidth="3" />)}
            <g className="particle" style={{ '--dx': '0px', '--dy': '-22px', animationDuration: '2.2s' }}>
              <path d="M0 -170 L26 -136 H10 V-110 H-10 V-136 H-26Z" fill="#FF7A3D" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
            </g>
            {[0, 1, 2, 3].map((i) => <rect key={i} className="grow-bar" style={{ animationDelay: `${i * 0.25}s` }} x={50 + i * 34} y={140 - (i + 1) * 40} width="26" height={(i + 1) * 40} rx="8" fill={['#7BD3FF', '#9BE79F', '#FFD166', '#FF9AA2'][i]} stroke="#fff" strokeWidth="3" />)}
          </g>
        </g>
      )
    case 'mata':
      return (
        <g>
          <path d="M-20 0 H820 V120 Q400 20 -20 120Z" fill="#FFB6C1" opacity=".75" />
          <path d="M-20 500 H820 V400 Q400 500 -20 400Z" fill="#FFB6C1" opacity=".75" />
          <g transform={`translate(${ax} ${ay})`}>
            <g className="organ-breathe">
              <circle r="150" fill="#fff" stroke="#BFE3FA" strokeWidth="5" />
              <circle r="104" fill="url(#iris)" stroke="#1E6FA6" strokeWidth="4" />
              {Array.from({ length: 24 }).map((_, i) => <line key={i} x1="0" y1="-30" x2="0" y2="-100" stroke="#fff" strokeOpacity=".28" strokeWidth="3" transform={`rotate(${i * 15})`} />)}
              <circle r="44" fill="#14202E" />
              <circle cx="-26" cy="-28" r="16" fill="#fff" opacity=".9" /><circle cx="22" cy="22" r="7" fill="#fff" opacity=".6" />
            </g>
          </g>
          {/* sinar cahaya */}
          {[0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 40} ${-10 + i * 20} L${ax - 40} ${ay - 20 + i * 18} L${ax - 40} ${ay + 20 + i * 18}Z`} fill="#FFF6A8" opacity=".25" />)}
        </g>
      )
    case 'darah':
      return (
        <g>
          <path d="M-20 0 H820 V70 Q640 130 400 80 T-20 90Z" fill="#9E2236" />
          <path d="M-20 500 H820 V430 Q640 380 400 420 T-20 410Z" fill="#9E2236" />
          <path d="M-20 70 Q200 120 400 78 T820 80" stroke="#C93C4C" strokeWidth="14" fill="none" opacity=".6" />
          <RBC x={150} y={150} s={0.9} dur={7} />
          <RBC x={300} y={330} s={0.7} dur={9} del={-3} />
          <RBC x={470} y={110} s={0.65} dur={8} del={-5} />
          <RBC x={ax + 30} y={ay + 40} s={1.15} dur={6} del={-2} />
          <RBC x={720} y={380} s={0.8} dur={10} del={-4} />
        </g>
      )
    case 'usus':
      return (
        <g>
          {[70, 190, 310, 430].map((y, i) => (
            <g key={i}>
              <path d={wave(y, 50 * (i % 2 ? 1 : -1))} stroke="#E8B54A" strokeWidth="76" fill="none" />
              <path d={wave(y, 50 * (i % 2 ? 1 : -1))} stroke="#FFD97A" strokeWidth="62" fill="none" />
              <path d={wave(y - 14, 50 * (i % 2 ? 1 : -1))} stroke="#FFF3C2" strokeWidth="8" strokeLinecap="round" fill="none" opacity=".8" />
            </g>
          ))}
          <g transform={`translate(${ax} ${ay})`}>
            {[[-60, 10], [0, -40], [60, 20], [10, 50]].map(([x, y], i) => (
              <g key={i} className="particle" style={{ '--dx': '14px', '--dy': '8px', animationDuration: `${3 + i}s` }}>
                <Particle type="bacteria" s={2.2} />
                <g transform={`translate(${x} ${y})`} />
              </g>
            ))}
          </g>
        </g>
      )
    case 'jantung':
      return (
        <g>
          <path d="M-20 90 Q200 40 400 90 T820 80" stroke="#E56A88" strokeWidth="40" fill="none" opacity=".5" />
          <path d="M-20 430 Q200 480 400 430 T820 440" stroke="#E56A88" strokeWidth="40" fill="none" opacity=".5" />
          <g transform={`translate(${ax} ${ay})`}>
            {[0, 1, 2].map((i) => <circle key={i} r="80" fill="none" stroke="#fff" strokeWidth="5" className="ring-pulse" style={{ animationDelay: `${i * 0.5}s` }} />)}
            <g className="heartbeat">
              <path d="M0 100 C-150 -10 -120 -110 -55 -110 C-20 -110 0 -80 0 -80 C0 -80 20 -110 55 -110 C120 -110 150 -10 0 100Z" fill="url(#heartg)" stroke="#C72D52" strokeWidth="5" strokeLinejoin="round" />
              <path d="M-80 -58 Q-60 -86 -30 -84" stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".6" />
            </g>
          </g>
        </g>
      )
    case 'imun':
      return (
        <g>
          <path d="M-20 440 Q200 400 400 440 T820 430 V520 H-20Z" fill="#6AD0D8" opacity=".55" />
          <g transform={`translate(${ax} ${ay})`}>
            <g className="organ-breathe">
              <path d="M0 -130 L100 -90 V10 C100 80 50 124 0 146 C-50 124 -100 80 -100 10 V-90Z" fill="url(#shieldg)" stroke="#1E9AB5" strokeWidth="6" strokeLinejoin="round" />
              <path d="M-42 6 L-10 42 L50 -28" stroke="#fff" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
          </g>
          {[[130, 130, 0.9], [330, 380, 0.7], [470, 90, 0.6]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <g className="particle" style={{ '--dx': '30px', '--dy': '-14px', animationDuration: `${6 + i * 2}s` }}>
                <circle r="40" fill="#fff" stroke="#BDEAF2" strokeWidth="3" />
                <circle cx="-12" cy="-4" r="5" fill="#2A1612" /><circle cx="12" cy="-4" r="5" fill="#2A1612" />
                <path d="M-9 10 Q0 18 9 10" stroke="#2A1612" strokeWidth="3" strokeLinecap="round" fill="none" />
              </g>
            </g>
          ))}
        </g>
      )
    case 'tulang':
      return (
        <g>
          <path d="M-20 450 Q200 400 400 450 T820 430 V520 H-20Z" fill="#8CC3F0" opacity=".7" />
          {/* tulang */}
          {[[120, 130, -20, 1], [260, 400, 15, 0.8], [440, 90, 8, 0.7]].map(([x, y, r, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
              <g className="particle" style={{ '--dx': '0px', '--dy': '-10px', animationDuration: `${4 + i}s` }}>
                <rect x="-60" y="-13" width="120" height="26" rx="12" fill="#FFF8E7" stroke="#E6D3A8" strokeWidth="3" />
                {[[-62, -14], [-62, 14], [62, -14], [62, 14]].map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r="15" fill="#FFF8E7" stroke="#E6D3A8" strokeWidth="3" />)}
              </g>
            </g>
          ))}
          {/* gigi besar */}
          <g transform={`translate(${ax} ${ay}) scale(1.7)`}>
            <g className="organ-breathe">
              <path d="M0 -60 C30 -75 62 -60 62 -25 C62 20 50 40 40 75 C35 90 20 90 18 70 C15 45 10 40 0 40 C-10 40 -15 45 -18 70 C-20 90 -35 90 -40 75 C-50 40 -62 20 -62 -25 C-62 -60 -30 -75 0 -60Z" fill="#fff" stroke="#9CC4EC" strokeWidth="4" />
              <path d="M-40 -48 Q-24 -62 -6 -56" stroke="#CFE6FB" strokeWidth="8" strokeLinecap="round" fill="none" />
              <circle cx="-14" cy="-10" r="4.5" fill="#2A3A55" /><circle cx="14" cy="-10" r="4.5" fill="#2A3A55" />
              <path d="M-8 4 Q0 12 8 4" stroke="#2A3A55" strokeWidth="3" strokeLinecap="round" fill="none" />
            </g>
          </g>
        </g>
      )
    case 'otak':
      return (
        <g>
          <g transform={`translate(${ax} ${ay})`}>
            <g className="organ-breathe">
              <ellipse cx="-44" cy="0" rx="86" ry="96" fill="url(#brain)" stroke="#C99BD9" strokeWidth="5" />
              <ellipse cx="44" cy="0" rx="86" ry="96" fill="url(#brain)" stroke="#C99BD9" strokeWidth="5" />
              <path d="M0 -90 Q-14 -30 0 0 T0 92" stroke="#D9B2E8" strokeWidth="5" fill="none" />
              <path d="M-100 -30 Q-76 -50 -52 -30 T-10 -34 M-110 20 Q-84 4 -60 24 T-14 18 M60 -40 Q84 -56 108 -36 M52 10 Q78 -6 104 14 M-80 60 Q-54 44 -30 62 M40 62 Q64 46 90 66" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" fill="none" />
            </g>
          </g>
          {/* sel saraf */}
          {[[120, 120], [260, 360], [420, 100], [700, 420], [90, 400]].map(([x, y], i, arr) => (
            <g key={i}>
              {i > 0 && <line x1={arr[i - 1][0]} y1={arr[i - 1][1]} x2={x} y2={y} stroke="#fff" strokeOpacity=".45" strokeWidth="4" strokeDasharray="4 10" />}
              <circle cx={x} cy={y} r="14" fill="#fff" stroke="#8C74F0" strokeWidth="4" className="twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
            </g>
          ))}
        </g>
      )
    case 'air':
      return (
        <g>
          <path d="M-20 400 Q100 360 200 400 T400 400 T600 400 T820 400 V520 H-20Z" fill="#3FB4EE" opacity=".6" className="wave-move" />
          <path d="M-20 440 Q100 405 200 440 T400 440 T600 440 T820 440 V520 H-20Z" fill="#1F94DA" opacity=".6" className="wave-move2" />
          <g transform={`translate(${ax} ${ay})`}>
            <g className="organ-breathe">
              <path d="M0 -120 C0 -120 90 -20 90 40 C90 92 50 120 0 120 C-50 120 -90 92 -90 40 C-90 -20 0 -120 0 -120Z" fill="url(#waterg)" stroke="#1F94DA" strokeWidth="5" />
              <path d="M-48 -4 Q-42 -50 -14 -78" stroke="#fff" strokeWidth="12" strokeLinecap="round" fill="none" opacity=".65" />
            </g>
          </g>
        </g>
      )
    default:
      return null
  }
}

function Defs() {
  return (
    <defs>
      <radialGradient id="rbcg" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#FF7C86" /><stop offset="1" stopColor="#D13347" /></radialGradient>
      <radialGradient id="iris" cx="50%" cy="50%" r="55%"><stop offset="0" stopColor="#3FB0E8" /><stop offset="0.7" stopColor="#2386C8" /><stop offset="1" stopColor="#14609A" /></radialGradient>
      <radialGradient id="heartg" cx="35%" cy="30%" r="85%"><stop offset="0" stopColor="#FF8FA8" /><stop offset="1" stopColor="#E0365D" /></radialGradient>
      <linearGradient id="shieldg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B4F1FA" /><stop offset="1" stopColor="#4DC3DB" /></linearGradient>
      <radialGradient id="brain" cx="35%" cy="30%" r="85%"><stop offset="0" stopColor="#FFD3EC" /><stop offset="1" stopColor="#E39BD0" /></radialGradient>
      <radialGradient id="waterg" cx="35%" cy="30%" r="85%"><stop offset="0" stopColor="#E3F8FF" /><stop offset="0.5" stopColor="#7BD3FF" /><stop offset="1" stopColor="#2FA6E8" /></radialGradient>
    </defs>
  )
}

function BodyBackground({ type = 'pencernaan', showTarget = false, className = '' }) {
  const cfg = CFG[type] || CFG.pencernaan
  const ref = useRef(null)
  const [tall, setTall] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setTall(e.contentRect.width / e.contentRect.height < 1.1))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // jangkar objek utama: layar lebar → kanan, layar tinggi (HP) → atas tengah
  const anchor = tall ? [400, 190] : [600, 210]
  const info = backgrounds[type]

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg key={type} className="w-full h-full bg-fade-in" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
        <Defs />
        <defs>
          <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cfg.bg[0]} /><stop offset="1" stopColor={cfg.bg[1]} /></linearGradient>
          <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#bgGrad)" />
        <Scene type={type} anchor={anchor} />
        <Particles type={cfg.p} n={cfg.n} />
        <rect width="800" height="500" fill="url(#vig)" />
        {showTarget && (
          <g transform={`translate(${anchor[0]} ${anchor[1]})`} className="target-pop">
            <circle r="110" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="14 12" className="target-spin" opacity=".95" />
            <circle r="128" fill="none" stroke="#FFD43B" strokeWidth="4" className="ring-pulse" />
            <g transform="translate(0 152)">
              <rect x={-(info?.label.length * 7 + 22)} y="-22" width={info?.label.length * 14 + 44} height="44" rx="22" fill="#fff" stroke="#FFD43B" strokeWidth="4" />
              <text textAnchor="middle" y="8" fontSize="24" fontWeight="700" fill="#25405C" fontFamily="Fredoka, sans-serif">{info?.label}</text>
            </g>
          </g>
        )}
      </svg>
    </div>
  )
}

export default memo(BodyBackground)
