// Gelembung dialog karakter. Teks baru memicu animasi muncul (key = teks).
export default function SpeechBubble({ text, name, color = '#F59E0B', tail = 'bottom', className = '', big = false }) {
  return (
    <div key={text} className={`relative bubble-in ${className}`}>
      <div
        className={`relative rounded-[1.75rem] bg-white px-5 py-3 shadow-[0_8px_0_rgba(37,64,92,0.15)] border-4 ${big ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'} font-semibold leading-snug text-tinta`}
        style={{ borderColor: color }}
      >
        {name && (
          <span className="absolute -top-4 left-5 rounded-full px-3 py-0.5 text-sm font-bold text-white shadow" style={{ background: color }}>
            {name}
          </span>
        )}
        <span className="block pt-1">{text}</span>
      </div>
      {tail === 'bottom' && (
        <svg className="absolute left-12 -bottom-[22px]" width="34" height="26" viewBox="0 0 34 26">
          <path d="M2 0 L17 24 L32 0Z" fill="#fff" stroke={color} strokeWidth="4" strokeLinejoin="round" />
          <rect x="4" y="-3" width="26" height="6" fill="#fff" />
        </svg>
      )}
    </div>
  )
}
