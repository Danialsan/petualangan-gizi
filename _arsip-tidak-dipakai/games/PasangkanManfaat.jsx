import { useRef, useState } from 'react'
import { Bone, Check, Droplets, Dumbbell, Eye, Heart, RotateCcw, ShieldCheck, Smile, Zap } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import FoodCharacter from '../FoodCharacter'
import MascotSays from '../MascotSays'
import { Stars } from '../Stars'
import { FOOD_MAP } from '../../data/foods'
import { PASANGAN, PASANGAN_AWAL, PUJIAN, SEMANGAT } from '../../data/quizzes'
import { speakLine, cancelSpeech } from '../../lib/speech'
import { sfx } from '../../lib/audio'

const ICONS = { Bone, Eye, Zap, Dumbbell, Droplets, ShieldCheck, Heart, Smile }
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5)
const pick = (a) => a[Math.floor(Math.random() * a.length)]

function newSet(first) {
  const pairs = first ? PASANGAN.filter((p) => PASANGAN_AWAL.includes(p.food)) : shuffle(PASANGAN).slice(0, 4)
  return { pairs, benefits: shuffle(pairs) }
}

export default function PasangkanManfaat({ onExit }) {
  const { settings, recordGame } = useApp()
  const [set, setSet] = useState(() => newSet(true))
  const [matched, setMatched] = useState([]) // id makanan yang sudah cocok
  const [selected, setSelected] = useState(null)
  const [mistakes, setMistakes] = useState(0)
  const [missFor, setMissFor] = useState({}) // foodId -> jumlah salah
  const [shake, setShake] = useState(null)
  const [msg, setMsg] = useState('Pasangkan makanan dengan manfaatnya. Sentuh makanan, lalu sentuh manfaatnya — atau seret!')
  const [mood, setMood] = useState('idle')
  const [burst, setBurst] = useState(0)
  const [stars, setStars] = useState(0)
  const saved = useRef(false)
  const cancel = useRef(null)
  const done = matched.length === set.pairs.length

  const say = (text) => {
    cancelSpeech()
    cancel.current && cancel.current()
    cancel.current = speakLine(text, { pitch: 1.5, rate: 0.9, voice: settings.voice })
  }

  const tryMatch = (foodId, benefitFood) => {
    if (matched.includes(foodId) || matched.includes(benefitFood)) return
    if (foodId === benefitFood) {
      sfx.success()
      const nm = [...matched, foodId]
      setMatched(nm)
      setSelected(null)
      setBurst((b) => b + 1)
      setMood('cheer')
      const text = `${pick(PUJIAN)} ${FOOD_MAP[foodId].nama} membuat ${set.pairs.find((p) => p.food === foodId).manfaat.toLowerCase()}!`
      setMsg(text)
      if (nm.length === set.pairs.length) {
        const s = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1
        setStars(s)
        if (!saved.current) {
          saved.current = true
          recordGame('pasang', s)
        }
        say('Hore! Semua sudah berpasangan! Kamu pintar sekali!')
      } else say(text)
    } else {
      sfx.hint()
      setMistakes((m) => m + 1)
      setMissFor((m) => ({ ...m, [foodId]: (m[foodId] || 0) + 1 }))
      setShake(benefitFood)
      setTimeout(() => setShake(null), 550)
      setSelected(null)
      setMood('idle')
      const text = `${pick(SEMANGAT)}`
      setMsg(text)
      say(text)
    }
  }

  const pickFood = (id) => {
    if (matched.includes(id)) return
    sfx.click()
    setSelected((s) => (s === id ? null : id))
    setMsg(`Pilih manfaat untuk ${FOOD_MAP[id].nama}!`)
    setMood('idle')
  }
  const pickBenefit = (foodId) => {
    if (!selected) {
      sfx.hint()
      setMsg('Sentuh dulu salah satu makanan di sebelah kiri ya!')
      return
    }
    tryMatch(selected, foodId)
  }

  const restart = () => {
    cancelSpeech()
    saved.current = false
    setSet(newSet(false))
    setMatched([])
    setSelected(null)
    setMistakes(0)
    setMissFor({})
    setStars(0)
    setMood('idle')
    setMsg('Ayo pasangkan lagi!')
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid grid-cols-2 gap-3 sm:gap-8">
        {/* makanan (kiri) */}
        <div className="flex flex-col gap-3">
          {set.pairs.map((p) => {
            const f = FOOD_MAP[p.food]
            const ok = matched.includes(p.food)
            const sel = selected === p.food
            return (
              <button
                key={p.food}
                draggable={!ok}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', p.food)
                  e.dataTransfer.effectAllowed = 'move'
                  setSelected(p.food)
                }}
                onClick={() => pickFood(p.food)}
                disabled={ok}
                className={`tile flex items-center gap-2 px-2 py-2 text-left transition ${ok ? 'opacity-45' : ''} ${sel ? 'scale-105 ring-8 ring-yellow-300' : ''}`}
                aria-pressed={sel}
                aria-label={`Makanan ${f.nama}`}
              >
                <div className="w-16 shrink-0 sm:w-24">
                  <FoodCharacter id={p.food} size="100%" interactive={false} action={sel ? 'jump' : 'idle'} />
                </div>
                <span className="text-xl font-extrabold text-slate-700 sm:text-3xl">{f.nama}</span>
                {ok && <Check className="ml-auto mr-1 rounded-full bg-emerald-500 p-1 text-white" size={30} strokeWidth={4} />}
              </button>
            )
          })}
        </div>

        {/* manfaat (kanan) */}
        <div className="flex flex-col gap-3">
          {set.benefits.map((p) => {
            const Icon = ICONS[p.icon] || Smile
            const ok = matched.includes(p.food)
            const hint = (missFor[selected] || 0) >= 2 && selected === p.food
            return (
              <button
                key={p.food}
                onClick={() => pickBenefit(p.food)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const id = e.dataTransfer.getData('text/plain')
                  if (id) tryMatch(id, p.food)
                }}
                disabled={ok}
                className={`tile flex min-h-[5.5rem] items-center gap-2 px-3 py-2 text-left transition sm:min-h-[7.5rem] ${shake === p.food ? 'wobble' : ''} ${hint ? 'glow-hint ring-4 ring-yellow-300' : ''} ${ok ? 'bg-emerald-50' : ''}`}
                aria-label={`Manfaat ${p.manfaat}`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky-100 text-sky-600 sm:h-14 sm:w-14">
                  <Icon size={28} />
                </span>
                <span className="flex-1 text-base font-extrabold leading-tight text-slate-700 sm:text-2xl">{p.manfaat}</span>
                {ok && (
                  <span className="w-12 shrink-0 sm:w-16">
                    <FoodCharacter id={p.food} size="100%" interactive={false} />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <MascotSays className="mt-5" text={msg} action={mood === 'cheer' ? 'cheer' : 'idle'} mood={mood === 'cheer' ? 'cheer' : 'happy'} burst={burst} />

      {done && (
        <div className="pop-in mt-4 rounded-[2rem] bg-white/90 p-5 text-center shadow-xl">
          <Stars n={stars} size={52} />
          <p className="mt-1 text-2xl font-extrabold text-slate-800">Semua pasangan benar!</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button className="btn-big" style={{ '--c': '#4CC26A', '--cd': '#2C9A48' }} onClick={restart}>
              <RotateCcw size={22} /> Main Lagi
            </button>
            <button className="btn-big" style={{ '--c': '#6C8CF0', '--cd': '#4A68C8' }} onClick={onExit}>
              Pilih Permainan
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
