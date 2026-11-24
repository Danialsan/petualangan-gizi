import { House, CalendarDays, Apple, Sparkles, Gamepad2, BookOpen, Star, ScanLine } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'
import AudioControl from './AudioControl'
import FoodCharacter from './FoodCharacter'

// Bilah atas: logo, progres belajar, kontrol audio. Bilah bawah: navigasi besar.
export function TopBar() {
  const { navigate, percent, progress } = useApp()
  return (
    <header className="relative z-30 flex items-center justify-between gap-2 px-3 py-2 md:px-5 bg-white/85 backdrop-blur border-b-4 border-white shadow">
      <button onClick={() => { sfx.click(); navigate('home') }} className="flex items-center gap-2 min-w-0" aria-label="Kembali ke halaman utama">
        <FoodCharacter id="gizi" size={34} still className="shrink-0" style={{ height: 40 }} />
        <span className="text-left leading-tight min-w-0">
          <span className="block text-lg md:text-2xl font-bold text-[#E8384F] truncate">Petualangan Gizi</span>
          <span className="hidden sm:block text-xs md:text-sm text-tinta/70 -mt-0.5 truncate">Kenali Makanan, Kenali Manfaatnya!</span>
        </span>
      </button>

      {/* <div className="hidden md:flex items-center gap-3 flex-1 max-w-xs mx-4" title="Progres belajar">
        <div className="flex-1 h-5 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-inner" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Progres belajar">
          <div className="h-full rounded-full bg-gradient-to-r from-[#5FCB6B] to-[#FFD43B] transition-all duration-700" style={{ width: `${Math.max(percent, 4)}%` }} />
        </div>
        <span className="font-bold text-tinta w-12">{percent}%</span>
      </div> */}

      {/* <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-full bg-[#FFF3C4] px-3 py-1.5 font-bold text-[#B07A00] border-2 border-white shadow-sm" title="Bintang yang dikumpulkan" aria-label={`${progress.stars} bintang`}>
          <Star size={20} fill="#FFD43B" stroke="#E8A800" />
          <span>{progress.stars}</span>
        </div>
        </div> */}
      <AudioControl />
    </header>
  )
}

const ITEMS = [
  { page: 'home', label: 'Beranda', Icon: House, color: '#FF6B81' },
  { page: 'menu', label: 'Menu', Icon: CalendarDays, color: '#FF9F43' },
  { page: 'galeri', label: 'Makanan', Icon: Apple, color: '#5FCB6B' },
  { page: 'scan', label: 'Scan', Icon: ScanLine, color: '#E8384F' },
  { page: 'gizi', label: 'Zat Gizi', Icon: Sparkles, color: '#6CC7F2' },
  { page: 'main', label: 'Main', Icon: Gamepad2, color: '#B691F5' },
  { page: 'panduan', label: 'Panduan', Icon: BookOpen, color: '#8A9BB0' },
]

export function BottomNav() {
  const { route, navigate } = useApp()
  const active = route.page === 'belajar' ? (route.params.day ? 'menu' : 'galeri') : route.page
  return (
    <nav className="relative z-30 grid grid-cols-7 gap-1 px-1 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] md:px-6 bg-white/90 backdrop-blur border-t-4 border-white shadow-[0_-4px_12px_rgba(0,0,0,0.06)]" aria-label="Navigasi utama">
      {ITEMS.map(({ page, label, Icon, color }) => {
        const on = active === page
        return (
          <button
            key={page}
            onClick={() => { sfx.click(); navigate(page) }}
            aria-current={on ? 'page' : undefined}
            className={`flex flex-col items-center justify-center rounded-2xl py-1.5 md:py-2 transition ${on ? 'scale-105' : 'hover:bg-slate-50'}`}
          >
            <span className="grid place-items-center h-9 w-9 md:h-11 md:w-11 rounded-full text-white shadow-[0_3px_0_rgba(0,0,0,0.15)]" style={{ background: on ? color : `${color}99` }}>
              <Icon size={22} />
            </span>
            <span className={`text-[10px] sm:text-[11px] md:text-sm font-semibold mt-0.5 ${on ? 'text-tinta' : 'text-tinta/60'}`}>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
