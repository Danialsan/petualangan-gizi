import { useEffect, useMemo, useRef, useState } from 'react'
import { RotateCcw, ArrowRight } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import QuizCard from '../QuizCard'
import MascotSays from '../MascotSays'
import { Stars } from '../Stars'
import { FOODS, FOOD_MAP } from '../../data/foods'
import { PUJIAN, SEMANGAT } from '../../data/quizzes'
import { speakLine, cancelSpeech } from '../../lib/speech'
import { sfx } from '../../lib/audio'

const ROUNDS = 6
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5)
const pick = (a) => a[Math.floor(Math.random() * a.length)]

function buildRounds() {
  return shuffle(FOODS)
    .slice(0, ROUNDS)
    .map((f) => {
      const others = shuffle(FOODS.filter((o) => o.id !== f.id)).slice(0, 2)
      return { food: f, options: shuffle([f, ...others]).map((o) => ({ id: o.id, nama: o.nama })) }
    })
}

export default function TebakMakanan({ onExit }) {
  const { settings, recordGame } = useApp()
  const [rounds, setRounds] = useState(buildRounds)
  const [i, setI] = useState(0)
  const [wrong, setWrong] = useState([])
  const [solved, setSolved] = useState(false)
  const [firstTry, setFirstTry] = useState(0)
  const [msg, setMsg] = useState('Dengarkan teka-tekinya, lalu pilih gambar yang benar!')
  const [burst, setBurst] = useState(0)
  const [mood, setMood] = useState('idle')
  const [finished, setFinished] = useState(false)
  const [stars, setStars] = useState(0)
  const cancel = useRef(null)
  const saved = useRef(false)

  const round = rounds[i]

  const speak = (text) => {
    cancelSpeech()
    cancel.current && cancel.current()
    cancel.current = speakLine(text, { pitch: 1.5, rate: 0.88, voice: settings.voice })
  }

  useEffect(() => {
    if (finished || !round) return
    const t = setTimeout(() => speak(round.food.clue), 350)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, finished, rounds])

  useEffect(() => () => cancelSpeech(), [])

  const onPick = (id) => {
    if (solved) return
    if (id === round.food.id) {
      const praise = pick(PUJIAN)
      const text = `${praise} Itu ${round.food.nama}!`
      sfx.success()
      setSolved(true)
      setBurst((b) => b + 1)
      setMood('cheer')
      setMsg(text)
      if (wrong.length === 0) setFirstTry((n) => n + 1)
      speak(text)
    } else {
      sfx.hint()
      const nw = [...wrong, id]
      setWrong(nw)
      const hint = `${pick(SEMANGAT)} Petunjuk: aku baik untuk ${round.food.organ.toLowerCase()}.`
      setMsg(hint)
      setMood('idle')
      speak(hint)
    }
  }

  const next = () => {
    sfx.click()
    if (i + 1 >= rounds.length) {
      const ratio = firstTry / rounds.length
      const s = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1
      setStars(s)
      setFinished(true)
      if (!saved.current) {
        saved.current = true
        recordGame('tebak', s)
        sfx.success()
      }
      return
    }
    setI(i + 1)
    setWrong([])
    setSolved(false)
    setMood('idle')
    setMsg('Pilih gambar yang benar ya!')
  }

  const restart = () => {
    cancelSpeech()
    saved.current = false
    setRounds(buildRounds())
    setI(0)
    setWrong([])
    setSolved(false)
    setFirstTry(0)
    setFinished(false)
    setMood('idle')
    setMsg('Dengarkan teka-tekinya, lalu pilih gambar yang benar!')
  }

  if (finished) {
    return (
      <div className="pop-in mx-auto max-w-xl rounded-[2rem] bg-white/90 p-6 text-center shadow-xl">
        <MascotSays text={stars === 3 ? 'Luar biasa! Kamu hebat sekali!' : 'Bagus! Kamu sudah berusaha dengan baik!'} action="cheer" mood="cheer" burst={1} />
        <div className="mt-2">
          <Stars n={stars} size={56} />
        </div>
        <p className="mt-2 text-2xl font-extrabold text-slate-800">
          {firstTry} dari {rounds.length} benar di percobaan pertama
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button className="btn-big" style={{ '--c': '#4CC26A', '--cd': '#2C9A48' }} onClick={restart}>
            <RotateCcw size={22} /> Main Lagi
          </button>
          <button className="btn-big" style={{ '--c': '#6C8CF0', '--cd': '#4A68C8' }} onClick={onExit}>
            Pilih Permainan
          </button>
        </div>
      </div>
    )
  }

  const reveal = wrong.length >= 2 && !solved

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-3 flex items-center justify-center gap-2" aria-label={`Soal ${i + 1} dari ${rounds.length}`}>
        {rounds.map((_, k) => (
          <span key={k} className={`h-3.5 rounded-full transition-all ${k === i ? 'w-10 bg-orange-400' : 'w-3.5'} ${k < i ? 'bg-emerald-500' : k !== i ? 'bg-white/80' : ''}`} />
        ))}
      </div>
      <QuizCard
        question={round.food.clue}
        options={round.options}
        wrong={wrong}
        correctId={round.food.id}
        solved={solved}
        reveal={reveal}
        onPick={onPick}
        onSpeak={() => speak(round.food.clue)}
      />
      <MascotSays className="mt-5" text={reveal ? `Ini dia jawabannya, yuk sentuh ${FOOD_MAP[round.food.id].nama}!` : msg} action={mood === 'cheer' ? 'cheer' : 'idle'} mood={mood === 'cheer' ? 'cheer' : 'happy'} burst={burst} />
      {solved && (
        <div className="pop-in mt-4 text-center">
          <button className="btn-big !px-8 !text-2xl" style={{ '--c': '#FF8A2B', '--cd': '#D4640A' }} onClick={next}>
            {i + 1 >= rounds.length ? 'Lihat Bintangku' : 'Lanjut'} <ArrowRight size={26} />
          </button>
        </div>
      )}
    </div>
  )
}
