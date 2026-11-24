import { useEffect, useState } from 'react'
import { Music, Music2, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

// Tombol musik latar, efek suara, dan layar penuh.
export default function AudioControl() {
  const { musicOn, sfxOn, toggleMusic, toggleSfx } = useApp()
  const [full, setFull] = useState(false)
  const canFull = typeof document !== 'undefined' && !!document.documentElement.requestFullscreen

  useEffect(() => {
    const f = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', f)
    return () => document.removeEventListener('fullscreenchange', f)
  }, [])

  const toggleFull = async () => {
    sfx.click()
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { /* layar penuh tidak didukung */ }
  }

  const base = 'grid place-items-center h-11 w-11 md:h-12 md:w-12 rounded-full shadow-[0_4px_0_rgba(0,0,0,0.15)] active:translate-y-0.5 transition'
  return (
    <div className="flex items-center gap-2">
      <button aria-label={musicOn ? 'Matikan musik' : 'Nyalakan musik'} aria-pressed={musicOn} title="Musik" onClick={() => { sfx.click(); toggleMusic() }} className={`${base} ${musicOn ? 'bg-[#FF8FA3] text-white' : 'bg-white text-slate-400'}`}>
        {musicOn ? <Music2 size={24} /> : <Music size={24} />}
      </button>
      <button aria-label={sfxOn ? 'Matikan efek suara' : 'Nyalakan efek suara'} aria-pressed={sfxOn} title="Efek suara" onClick={toggleSfx} className={`${base} ${sfxOn ? 'bg-[#5FCB6B] text-white' : 'bg-white text-slate-400'}`}>
        {sfxOn ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>
      {canFull && (
        <button aria-label="Layar penuh" title="Layar penuh" onClick={toggleFull} className={`${base} hidden sm:grid bg-[#6CC7F2] text-white`}>
          {full ? <Minimize size={22} /> : <Maximize size={22} />}
        </button>
      )}
    </div>
  )
}
