import { useState } from 'react'
import { Rocket, Apple, Volume2, Pause, ScanLine } from 'lucide-react'
import SkyBackground from '../components/SkyBackground'
import FoodCharacter from '../components/FoodCharacter'
import SpeechBubble from '../components/SpeechBubble'
import useSpeech from '../hooks/useSpeech'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

const SAPA = [
  { t: 'Halo teman-teman! Aku adalah Gizi!', a: 'wave' },
  { t: 'Yuk, ikut petualanganku untuk mengenal makanan sehat dan bergizi!', a: 'jump' },
]
const FULL = SAPA.map((s) => s.t).join(' ')

const FRIENDS = [
  { id: 'wortel', cls: 'left-[2%] top-[34%]', size: 84, d: 0 },
  { id: 'telur', cls: 'left-[14%] bottom-[3%]', size: 78, d: 0.5 },
  { id: 'susu', cls: 'right-[2%] top-[36%]', size: 84, d: 1 },
  { id: 'pisang', cls: 'right-[12%] bottom-[3%]', size: 78, d: 1.5 },
]

function Logo() {
  const word = 'PETUALANGAN'
  const cols = ['#FF5D6C', '#FF9F43', '#FFC400', '#5FCB6B', '#2FB5E8', '#8E6CF0']
  return (
    <div className="inline-flex flex-col items-start">
      <div className="flex items-end gap-0.5 text-4xl sm:text-5xl md:text-6xl font-bold tracking-wide drop-shadow-[0_4px_0_rgba(255,255,255,0.9)]" aria-label="Petualangan Gizi">
        {word.split('').map((ch, i) => <span key={i} style={{ color: cols[i % cols.length], WebkitTextStroke: '2px #fff', paintOrder: 'stroke fill' }}>{ch}</span>)}
      </div>
      <div className="flex items-center gap-2 -mt-1">
        <span className="rounded-full bg-[#E8384F] text-white px-4 py-0.5 text-2xl md:text-3xl font-bold shadow-[0_4px_0_rgba(0,0,0,0.15)]">GIZI</span>
        <span className="text-sm md:text-lg font-semibold text-tinta">Kenali Makanan, Kenali Manfaatnya!</span>
      </div>
    </div>
  )
}

export default function Home() {
  const { navigate, percent } = useApp()
  const sp = useSpeech()
  const [line, setLine] = useState(-1)
  const [anim, setAnim] = useState('wave')

  const hear = () => {
    sfx.click()
    if (sp.speaking) return sp.pause()
    if (sp.paused) return sp.resume()
    sp.play(SAPA, { pitch: 1.6, rate: 0.9, onLine: (i, l) => { setLine(i); setAnim(l.a) }, onEnd: () => { setLine(-1); setAnim('wave') } })
  }

  return (
    <div className="relative h-full overflow-y-auto">
      <SkyBackground />
      <div className="relative z-10 mx-auto grid min-h-full max-w-6xl items-center gap-2 px-4 py-4 md:grid-cols-2 md:gap-6 md:py-6">
        {/* kolom teks */}
        <section className="order-2 md:order-1 flex flex-col items-center md:items-start text-center md:text-left gap-3 md:gap-4">
          {/* <Logo /> */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-tinta">
            Halo Teman-Teman!<br />
            <span className="text-[#E8384F]">Yuk, Belajar Makan Bergizi!</span>
          </h1>
          <p className="text-lg md:text-xl text-tinta/80 max-w-md">
            Bertemu karakter makanan lucu, masuk ke dalam tubuh, dan temukan manfaat makanan sehat untuk badanmu.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4 mt-1">
            <button className="btn-big bg-gradient-to-b from-[#FF7A8A] to-[#E8384F] glow" onClick={() => { sfx.click(); navigate('menu') }}>
              <Rocket size={28} /> MULAI PETUALANGAN
            </button>
            <button className="btn-big bg-gradient-to-b from-[#7FD96B] to-[#43B65A]" onClick={() => { sfx.click(); navigate('galeri') }}>
              <Apple size={28} /> KENALI MAKANAN
            </button>
            <button className="btn-big bg-gradient-to-b from-[#6CC7F2] to-[#2FA6E8]" onClick={() => { sfx.click(); navigate('scan') }}>
              <ScanLine size={28} /> SCAN MAKANAN
            </button>
          </div>
          {/* <div className="flex items-center gap-3 rounded-full bg-white/80 px-4 py-2 border-2 border-white shadow">
            <span className="font-semibold">Progres belajarmu</span>
            <div className="h-4 w-28 md:w-40 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-gradient-to-r from-[#5FCB6B] to-[#FFD43B] transition-all" style={{ width: `${Math.max(percent, 3)}%` }} /></div>
            <span className="font-bold">{percent}%</span>
          </div> */}
        </section>

        {/* kolom maskot */}
        <section className="order-1 md:order-2 relative mx-auto h-[400px] sm:h-[440px] md:h-[540px] w-full max-w-[520px]">
          <div className="absolute left-0 right-0 top-0 z-20 mx-auto max-w-[440px]">
            <SpeechBubble text={line >= 0 ? SAPA[line].t : FULL} name="Gizi" color="#E8384F" />
          </div>
          {FRIENDS.map((f) => (
            <div key={f.id} className={`absolute z-10 floaty ${f.cls}`} style={{ animationDelay: `${f.d}s` }}>
              <FoodCharacter id={f.id} size={f.size} clickable still />
            </div>
          ))}
          <div className="absolute bottom-6 md:bottom-4 left-1/2 -translate-x-1/2 z-10">
            <FoodCharacter id="gizi" size={window.innerWidth < 640 ? 190 : 250} wave={anim === 'wave' || !sp.speaking} jump={anim === 'jump' && sp.speaking} speaking={sp.speaking} clickable />
          </div>
          <button onClick={hear} className="btn-mid absolute bottom-0 left-1/2 z-20 -translate-x-1/2 bg-gradient-to-b from-[#6CC7F2] to-[#2FA6E8] whitespace-nowrap" aria-label="Dengarkan sapaan Gizi">
            {sp.speaking ? <Pause size={22} /> : <Volume2 size={22} />}
            {sp.speaking ? 'Jeda' : sp.paused ? 'Lanjutkan' : 'Dengarkan Gizi'}
          </button>
        </section>
      </div>
    </div>
  )
}
