import { useState, useEffect } from 'react'
import { Volume2, Pause, Lightbulb } from 'lucide-react'
import SkyBackground from '../components/SkyBackground'
import FoodCharacter from '../components/FoodCharacter'
import SpeechBubble from '../components/SpeechBubble'
import useSpeech from '../hooks/useSpeech'
import { nutrients } from '../data/nutrients'
import { getFood } from '../data/foods'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

// Halaman "Mengenal Gizi": 7 zat gizi, masing-masing dijelaskan oleh sebuah karakter.
export default function Nutrition() {
  const { markNutrient, progress } = useApp()
  const [sel, setSel] = useState(nutrients[0])
  const [line, setLine] = useState(0)
  const sp = useSpeech()

  const play = (n = sel) => {
    sp.play(n.dialog.map((t) => ({ t })), { pitch: 1.55, rate: 0.9, onLine: (i) => setLine(i), onEnd: () => markNutrient(n.id) })
  }
  useEffect(() => { markNutrient(sel.id); setLine(0); sp.stop() /* eslint-disable-next-line */ }, [sel.id])

  const pick = (n) => { sfx.click(); setSel(n) }
  return (
    <div className="relative h-full overflow-y-auto">
      <SkyBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-4">
        <h1 className="mb-3 text-center text-3xl md:text-5xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Mengenal Zat Gizi</h1>
        <div className="mb-4 flex flex-wrap justify-center gap-2 md:gap-3" role="tablist" aria-label="Pilih zat gizi">
          {nutrients.map((n) => {
            const on = n.id === sel.id
            const seen = progress.nutrients.includes(n.id)
            return (
              <button key={n.id} role="tab" aria-selected={on} onClick={() => pick(n)} className={`rounded-full px-4 py-2 text-lg md:text-xl font-bold shadow-[0_5px_0_rgba(0,0,0,0.15)] transition ${on ? 'scale-110 text-white' : 'bg-white text-tinta hover:scale-105'}`} style={on ? { background: n.warna.aksen } : { borderBottom: `4px solid ${n.warna.aksen}` }}>
                {n.nama}{seen && !on ? ' ✓' : ''}
              </button>
            )
          })}
        </div>

        <section key={sel.id} className="pop-in grid items-center gap-4 rounded-[2.5rem] border-8 border-white p-4 shadow-[0_12px_0_rgba(37,64,92,0.15)] md:grid-cols-5" style={{ background: `linear-gradient(160deg, ${sel.warna.dari}, ${sel.warna.ke})` }}>
          <div className="relative flex flex-col items-center md:col-span-2">
            <FoodCharacter id={sel.karakter} size={210} speaking={sp.speaking} wave={sp.speaking && line === 0} jump={sp.speaking && line === 1} clickable />
            <button onClick={() => { sfx.click(); sp.speaking ? sp.pause() : sp.paused ? sp.resume() : play() }} className="btn-mid mt-1 bg-gradient-to-b from-[#6CC7F2] to-[#2FA6E8]">
              {sp.speaking ? <Pause size={22} /> : <Volume2 size={22} />} {sp.speaking ? 'Jeda' : sp.paused ? 'Lanjutkan' : 'Dengarkan'}
            </button>
          </div>
          <div className="space-y-3 md:col-span-3">
            <SpeechBubble text={sel.dialog[line] || sel.dialog[0]} name={sel.nama} color={sel.warna.aksen} big tail={null} />
            <div className="rounded-3xl bg-white/85 p-4">
              <h2 className="flex items-center gap-2 text-2xl font-bold" style={{ color: sel.warna.aksen }}><Lightbulb /> Manfaat {sel.nama}</h2>
              <p className="text-xl font-semibold">{sel.manfaat}</p>
              <h3 className="mt-3 text-xl font-bold">Ada di makanan ini:</h3>
              <div className="mt-1 flex flex-wrap items-end gap-2">
                {sel.contoh.map((id) => {
                  const f = getFood(id)
                  return (
                    <div key={id} className="flex flex-col items-center">
                      <FoodCharacter id={id} size={62} still />
                      <span className="text-sm font-bold" style={{ color: f.warna.aksen }}>{f.nama}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
