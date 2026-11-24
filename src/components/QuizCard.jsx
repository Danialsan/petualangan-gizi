import { useEffect, useMemo, useState } from 'react'
import { Volume2, ArrowRight, RotateCcw, Star } from 'lucide-react'
import FoodCharacter from './FoodCharacter'
import SpeechBubble from './SpeechBubble'
import StarBurst from './StarBurst'
import useSpeech from '../hooks/useSpeech'
import { getFood } from '../data/foods'
import { tebakPool, pujian, semangat } from '../data/quizzes'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

const ROUNDS = 5
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const pick = (a) => a[Math.floor(Math.random() * a.length)]

function makeQuestions() {
  return shuffle(tebakPool).slice(0, ROUNDS).map((q) => ({
    ...q,
    options: shuffle([q.answer, ...shuffle(tebakPool.filter((x) => x.answer !== q.answer)).slice(0, 2).map((x) => x.answer)]),
  }))
}

// PERMAINAN 1 — Tebak Makanan
export default function QuizCard({ onExit }) {
  const { addStars, setGameBest } = useApp()
  const [qs, setQs] = useState(makeQuestions)
  const [i, setI] = useState(0)
  const [wrong, setWrong] = useState([])
  const [shake, setShake] = useState(null)
  const [solved, setSolved] = useState(false)
  const [score, setScore] = useState(0)
  const [msg, setMsg] = useState(null)
  const [burst, setBurst] = useState(false)
  const [end, setEnd] = useState(false)
  const sp = useSpeech()
  const q = qs[i]

  const hear = () => sp.play([{ t: q.clue }], { pitch: 1.55, rate: 0.88 })
  useEffect(() => {
    if (end) return
    setWrong([]); setSolved(false); setMsg(null)
    const t = setTimeout(hear, 500)
    return () => clearTimeout(t)
    // eslint-disable-next-line
  }, [i, end])

  const choose = (id) => {
    if (solved || wrong.includes(id)) return
    if (id === q.answer) {
      sfx.correct(); setSolved(true); setBurst(true); setScore((s) => s + 1); addStars(1)
      const f = getFood(id)
      setMsg({ ok: true, t: `${pick(pujian)} Itu ${f.nama}!` })
      sp.play([{ t: `${pick(pujian)} Itu ${f.nama}!` }], { pitch: 1.6, rate: 0.95 })
    } else {
      sfx.oops(); setWrong((w) => [...w, id]); setShake(id); setTimeout(() => setShake(null), 450)
      setMsg({ ok: false, t: `${pick(semangat)} ${q.hint}` })
      sp.play([{ t: pick(semangat) }, { t: q.hint }], { pitch: 1.55, rate: 0.9 })
    }
  }
  const next = () => {
    sfx.click(); sp.stop()
    if (i + 1 >= qs.length) { setGameBest('tebak', score); setEnd(true) } else setI(i + 1)
  }
  const again = () => { sfx.click(); setQs(makeQuestions()); setI(0); setScore(0); setEnd(false) }

  if (end) {
    return (
      <div className="pop-in mx-auto max-w-lg rounded-[2rem] border-8 border-[#FFD43B] bg-white p-6 text-center shadow-xl">
        <FoodCharacter id="gizi" size={150} wave jump />
        <h2 className="text-3xl font-bold text-[#E8384F]">Hebat sekali!</h2>
        <div className="my-2 flex justify-center gap-1">{Array.from({ length: ROUNDS }).map((_, k) => <Star key={k} size={44} fill={k < score ? '#FFD43B' : '#E5E7EB'} stroke={k < score ? '#E8A800' : '#CBD5E1'} />)}</div>
        <p className="text-xl font-semibold">Kamu mendapat {score} bintang! Teruslah belajar makan bergizi.</p>
        <div className="mt-4 flex flex-col gap-3">
          <button onClick={again} className="btn-mid bg-gradient-to-b from-[#7FD96B] to-[#43B65A]"><RotateCcw size={22} /> Main Lagi</button>
          <button onClick={onExit} className="btn-mid bg-gradient-to-b from-[#8FA3B8] to-[#64788F]">Pilih Permainan Lain</button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl pb-6">
      <StarBurst show={burst} onDone={() => setBurst(false)} />
      <div className="mb-3 flex items-center justify-between rounded-full bg-white/85 px-4 py-2 font-bold shadow">
        <span>Pertanyaan {i + 1} dari {qs.length}</span>
        <span className="flex items-center gap-1"><Star size={22} fill="#FFD43B" stroke="#E8A800" /> {score}</span>
      </div>
      <div className="grid items-center gap-3 md:grid-cols-[auto_1fr]">
        <div className="mx-auto"><FoodCharacter id="gizi" size={140} speaking={sp.speaking} jump={solved} wave={!solved && !sp.speaking} /></div>
        <div className="space-y-2">
          <SpeechBubble text={q.clue} name="Gizi bertanya" color="#E8384F" tail={null} big />
          <button onClick={() => { sfx.click(); hear() }} className="btn-mid bg-gradient-to-b from-[#6CC7F2] to-[#2FA6E8]"><Volume2 size={22} /> Dengarkan Pertanyaan</button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 md:gap-5">
        {q.options.map((id) => {
          const f = getFood(id)
          const bad = wrong.includes(id)
          const good = solved && id === q.answer
          return (
            <button key={id} onClick={() => choose(id)} disabled={solved && !good} aria-label={f.nama}
              className={`flex flex-col items-center rounded-[1.75rem] border-4 bg-white p-2 shadow-[0_8px_0_rgba(37,64,92,0.13)] transition ${shake === id ? 'shake-soft' : ''} ${bad ? 'opacity-40 scale-90' : 'hover:-translate-y-1'} ${good ? 'scale-105 glow' : ''}`}
              style={{ borderColor: good ? '#5FCB6B' : `${f.warna.aksen}66` }}>
              <FoodCharacter id={id} size={window.innerWidth < 640 ? 82 : 130} still={!good} jump={good} />
              <span className="text-lg md:text-2xl font-bold" style={{ color: f.warna.aksen }}>{f.nama}</span>
            </button>
          )
        })}
      </div>

      {msg && (
        <div className={`pop-in mt-4 rounded-3xl border-4 bg-white p-3 text-center text-xl md:text-2xl font-bold ${msg.ok ? 'border-[#5FCB6B] text-[#2E8B3E]' : 'border-[#FFB84D] text-[#B46A00]'}`}>{msg.t}</div>
      )}
      {solved && (
        <div className="mt-4 text-center">
          <button onClick={next} className="btn-big bg-gradient-to-b from-[#7FD96B] to-[#43B65A] glow">{i + 1 >= qs.length ? 'Lihat Bintangku' : 'Lanjut'} <ArrowRight size={28} /></button>
        </div>
      )}
    </div>
  )
}
