// Latar ceria untuk halaman non-organ: langit, matahari, awan bergerak, bukit hijau, gelembung.
export default function SkyBackground({ tone = 'day' }) {
  const sky = tone === 'warm' ? ['#FFE9B8', '#FFD1A1'] : ['#9ADFFF', '#E6F8FF']
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${sky[0]}, ${sky[1]})` }} />
      <svg className="absolute right-[6%] top-[5%] w-24 md:w-36 wiggle" viewBox="0 0 100 100">
        <g stroke="#FFC107" strokeWidth="6" strokeLinecap="round">
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1="50" y1="6" x2="50" y2="16" transform={`rotate(${i * 30} 50 50)`} />)}
        </g>
        <circle cx="50" cy="50" r="26" fill="#FFD43B" />
        <circle cx="42" cy="42" r="8" fill="#fff" opacity=".4" />
      </svg>
      {[8, 22, 40].map((top, i) => (
        <svg key={i} className="cloud absolute" style={{ top: `${top}%`, animationDelay: `${-i * 24}s`, animationDuration: `${60 + i * 20}s` }} width={110 - i * 15} viewBox="0 0 120 60">
          <path d="M20 50 Q4 50 6 36 Q8 24 24 26 Q28 8 50 10 Q66 2 78 18 Q100 14 104 34 Q114 50 96 50Z" fill="#fff" opacity=".9" />
        </svg>
      ))}
      <svg className="absolute bottom-0 left-0 w-full h-[22%]" viewBox="0 0 800 160" preserveAspectRatio="none">
        <path d="M0 70 Q140 10 300 60 T600 50 T800 70 V160 H0Z" fill="#7ED87E" />
        <path d="M0 110 Q200 60 400 105 T800 90 V160 H0Z" fill="#5FCB6B" />
        <path d="M0 140 Q200 110 420 135 T800 125 V160 H0Z" fill="#43B65A" />
      </svg>
      {[[12, 60, 14], [30, 75, 10], [72, 68, 12], [88, 82, 9], [55, 85, 8]].map(([l, t, s], i) => (
        <span key={i} className="floaty absolute rounded-full bg-white/60 border-2 border-white" style={{ left: `${l}%`, top: `${t}%`, width: s * 2, height: s * 2, animationDelay: `${i * 0.6}s` }} />
      ))}
    </div>
  )
}
