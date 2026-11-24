import { useMemo, useState } from 'react'
import { Bone, Eye, Zap, Dumbbell, Droplets, Heart, Brain, ShieldCheck, Check, RotateCcw } from 'lucide-react'
import FoodCharacter from './FoodCharacter'
import StarBurst from './StarBurst'
import useSpeech from '../hooks/useSpeech'
import { getFood } from '../data/foods'
import { matchPool, matchFirstRound, pujian, semangat } from '../data/quizzes'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

const ICONS = { Bone, Eye, Zap, Dumbbell, Droplets, Heart, Brain, ShieldCheck }
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const pick = (a) => a[Math.floor(Math.random() * a.length)]

function makeRound(first) {
  const pairs = first ? matchPool.filter((p) => matchFirstRound.includes(p.food)) : shuffle(matchPool).slice(0, 4)
  return { foods: shuffle(pairs), benefits: shuffle(pairs) }
}

// PERMAINAN 2 — Pasangkan Makanan dengan Manfaatnya (klik, atau seret dengan mouse)
export default function MatchGame({ onExit }) {
  const { addStars, setGameBest } = useApp()
  const [round, setRound] = useState(() => makeRound(true))
  const [first, setFirst] = useState(true)
  const [sel, setSel] = useState(null)
  const [done, setDone] = useState([])
  const [shakeB, setShakeB] = useState(null)
  const [msg, setMsg] = useState('Pilih makanan, lalu pilih manfaatnya. Kamu juga bisa menyeretnya!')
  const [burst, setBurst] = useState(false)
  const sp = useSpeech()
  const all = round.foods.length
  const finished = done.length === all

  const tryPair = (foodId, benefitFood) => {
    if (done.includes(foodId) || done.includes(benefitFood)) return
    if (foodId === benefitFood) {
      sfx.correct(); setBurst(true); addStars(1)
      const nd = [...done, foodId]
      setDone(nd); setSel(null)
      const f = getFood(foodId)
      const t = nd.length === all ? `${pick(pujian)} Semua pasangan benar!` : `${pick(pujian)} ${f.nama} cocok!`
      setMsg(t); sp.play([{ t }], { pitch: 1.6, rate: 0.95 })
      if (nd.length === all) setGameBest('pasang', all)
    } else {
      sfx.oops(); setShakeB(benefitFood); setTimeout(() => setShakeB(null), 450)
      const f = getFood(foodId)
      const t = `${pick(semangat)} Ingat, ${f.nama} mengandung ${f.kandungan[0].toLowerCase()}.`
      setMsg(t); sp.play([{ t }], { pitch: 1.55, rate: 0.9 })
    }
  }

  const again = () => { sfx.click(); setRound(makeRound(false)); setFirst(false); setDone([]); setSel(null); setMsg('Ayo pasangkan lagi!') }

  return (
    <div className="mx-auto max-w-4xl pb-6">
      <StarBurst show={burst} onDone={() => setBurst(false)} />
      <h2 className="text-center text-3xl md:text-4xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Pasangkan Makanan dengan Manfaatnya</h2>
      <div className="mx-auto my-3 max-w-xl rounded-3xl border-4 border-white bg-white/90 p-3 text-center text-lg md:text-xl font-semibold shadow">{msg}</div>

      <div className="grid grid-cols-2 gap-4 md:gap-8">
        {/* makanan */}
        <div className="flex flex-col gap-3">
          {round.foods.map((p) => {
            const f = getFood(p.food)
            const ok = done.includes(p.food)
            const on = sel === p.food
            return (
              <button key={p.food} draggable={!ok} onDragStart={(e) => { e.dataTransfer.setData('text/plain', p.food); setSel(p.food) }}
                onClick={() => { if (ok) return; sfx.click(); setSel(on ? null : p.food) }}
                aria-pressed={on} aria-label={`Makanan ${f.nama}`}
                className={`relative flex items-center gap-2 rounded-[1.5rem] border-4 bg-white p-2 shadow-[0_6px_0_rgba(37,64,92,0.13)] transition ${on ? 'scale-105 glow' : 'hover:-translate-y-0.5'} ${ok ? 'opacity-70' : 'cursor-grab'}`}
                style={{ borderColor: ok ? '#5FCB6B' : on ? '#FFD43B' : `${f.warna.aksen}66` }}>
                <FoodCharacter id={p.food} size={window.innerWidth < 640 ? 62 : 84} still={!on} jump={ok && false} />
                <span className="text-xl md:text-2xl font-bold" style={{ color: f.warna.aksen }}>{f.nama}</span>
                {ok && <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-[#5FCB6B] text-white border-2 border-white"><Check size={18} strokeWidth={4} /></span>}
              </button>
            )
          })}
        </div>
        {/* manfaat */}
        <div className="flex flex-col gap-3">
          {round.benefits.map((p) => {
            const Icon = ICONS[p.icon] || Zap
            const ok = done.includes(p.food)
            return (
              <button key={p.food}
                onClick={() => { if (sel) tryPair(sel, p.food); else { sfx.click(); setMsg('Pilih makanan dulu, ya!') } }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); tryPair(e.dataTransfer.getData('text/plain') || sel, p.food) }}
                className={`relative flex min-h-[100px] md:min-h-[116px] items-center gap-3 rounded-[1.5rem] border-4 border-dashed p-3 text-left transition ${shakeB === p.food ? 'shake-soft' : ''} ${ok ? 'border-[#5FCB6B] bg-[#E8F9E6]' : sel ? 'border-[#FFB84D] bg-[#FFF8E1] hover:scale-[1.03]' : 'border-sky-300 bg-white/85'}`}>
                <span className={`grid h-12 w-12 md:h-14 md:w-14 shrink-0 place-items-center rounded-full text-white ${ok ? 'bg-[#5FCB6B]' : 'bg-[#6CC7F2]'}`}><Icon size={28} /></span>
                <span className="text-lg md:text-xl font-bold leading-tight">{p.manfaat}</span>
                {ok && <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-[#5FCB6B] text-white border-2 border-white"><Check size={18} strokeWidth={4} /></span>}
              </button>
            )
          })}
        </div>
      </div>

      {finished && (
        <div className="pop-in mt-5 flex flex-col items-center gap-3 text-center">
          <FoodCharacter id="gizi" size={120} wave jump />
          <p className="text-2xl font-bold text-[#E8384F]">Hore! Kamu pintar sekali!</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={again} className="btn-mid bg-gradient-to-b from-[#7FD96B] to-[#43B65A]"><RotateCcw size={22} /> Main Lagi</button>
            <button onClick={onExit} className="btn-mid bg-gradient-to-b from-[#8FA3B8] to-[#64788F]">Pilih Permainan Lain</button>
          </div>
        </div>
      )}
    </div>
  )
}
