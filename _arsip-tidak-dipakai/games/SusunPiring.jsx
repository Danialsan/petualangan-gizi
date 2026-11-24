import { useMemo, useRef, useState } from 'react'
import { RotateCcw, Sparkles, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import FoodCharacter from '../FoodCharacter'
import MascotSays from '../MascotSays'
import { Stars } from '../Stars'
import { FOODS, FOOD_MAP, KELOMPOK } from '../../data/foods'
import { PIRING } from '../../data/quizzes'
import { speakLine, cancelSpeech } from '../../lib/speech'
import { sfx } from '../../lib/audio'

const shuffle = (a) => [...a].sort(() => Math.random() - 0.5)
const NAMA_KELOMPOK = { pokok: 'makanan pokok', lauk: 'lauk', sayur: 'sayur', buah: 'buah' }

export default function SusunPiring({ onExit }) {
  const { settings, recordGame } = useApp()
  const tray = useMemo(() => shuffle(FOODS), [])
  const [plate, setPlate] = useState([])
  const [msg, setMsg] = useState('Ayo isi piringmu! Pilih makanan yang beragam: pokok, lauk, sayur, dan buah.')
  const [mood, setMood] = useState('idle')
  const [burst, setBurst] = useState(0)
  const [stars, setStars] = useState(0)
  const [tries, setTries] = useState(0)
  const [success, setSuccess] = useState(false)
  const cancel = useRef(null)
  const saved = useRef(false)

  const say = (text) => {
    cancelSpeech()
    cancel.current && cancel.current()
    cancel.current = speakLine(text, { pitch: 1.5, rate: 0.9, voice: settings.voice })
  }

  const toggle = (id) => {
    if (success) return
    sfx.click()
    setPlate((p) => {
      if (p.includes(id)) return p.filter((x) => x !== id)
      if (p.length >= PIRING.maksItem) {
        setMsg(`Piringnya sudah penuh! Sentuh makanan di piring untuk menukarnya.`)
        return p
      }
      return [...p, id]
    })
    setMood('idle')
  }

  const check = () => {
    const groups = new Set(plate.map((id) => FOOD_MAP[id].kelompok))
    const missing = PIRING.wajib.filter((g) => !groups.has(g))
    setTries((t) => t + 1)
    if (plate.length === 0) {
      sfx.hint()
      const t = 'Piringmu masih kosong. Yuk pilih makanan dulu!'
      setMsg(t)
      say(t)
      return
    }
    if (missing.length === 0) {
      sfx.success()
      const s = tries === 0 ? 3 : tries <= 2 ? 2 : 1
      setStars(s)
      setSuccess(true)
      setMood('cheer')
      setBurst((b) => b + 1)
      const t = groups.has('susu') ? 'Hebat sekali! Piringmu seimbang, dan ada susu juga!' : 'Hebat sekali! Piringmu bergizi seimbang!'
      setMsg(t)
      say(t)
      if (!saved.current) {
        saved.current = true
        recordGame('piring', s)
      }
    } else {
      sfx.hint()
      const m = missing[0]
      const t = `Piringmu hampir bagus! Yuk tambahkan ${PIRING.petunjuk[m]}.`
      setMsg(t)
      setMood('idle')
      say(t)
    }
  }

  const restart = () => {
    cancelSpeech()
    saved.current = false
    setPlate([])
    setSuccess(false)
    setStars(0)
    setTries(0)
    setMood('idle')
    setMsg('Ayo susun piring bergizi yang baru!')
  }

  const present = new Set(plate.map((id) => FOOD_MAP[id].kelompok))

  return (
    <div className="mx-auto max-w-5xl">
      {/* panduan kelompok */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {PIRING.wajib.map((g) => (
          <span key={g} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-base font-extrabold shadow" style={{ color: KELOMPOK[g].warna }}>
            <span className="h-4 w-4 rounded-full" style={{ background: KELOMPOK[g].warna, opacity: present.has(g) ? 1 : 0.35 }} />
            {KELOMPOK[g].label}
            {present.has(g) && <span aria-label="sudah ada">✔</span>}
          </span>
        ))}
      </div>

      <div className="grid items-start gap-5 md:grid-cols-[minmax(260px,380px)_1fr]">
        {/* piring */}
        <div className="mx-auto w-full max-w-[380px]">
          <div className="relative mx-auto aspect-square w-full">
            <div className="absolute inset-0 rounded-full border-[10px] border-white bg-gradient-to-br from-sky-50 to-sky-200 shadow-[0_14px_26px_rgba(31,58,95,.28)]" />
            <div className="absolute inset-[11%] rounded-full border-4 border-dashed border-sky-300/70" />
            {plate.length === 0 && <div className="absolute inset-0 grid place-items-center px-14 text-center text-xl font-extrabold text-sky-400">Piringku masih kosong</div>}
            {plate.map((id, i) => {
              const n = plate.length
              const a = (i / Math.max(n, 1)) * Math.PI * 2 - Math.PI / 2
              const r = n === 1 ? 0 : 29
              const left = 50 + Math.cos(a) * r
              const top = 50 + Math.sin(a) * r
              const w = n <= 2 ? 34 : n <= 4 ? 30 : 26
              return (
                <button
                  key={id}
                  onClick={() => toggle(id)}
                  className="pop-in absolute -translate-x-1/2 -translate-y-1/2 transition hover:scale-110"
                  style={{ left: `${left}%`, top: `${top}%`, width: `${w}%` }}
                  aria-label={`Keluarkan ${FOOD_MAP[id].nama} dari piring`}
                >
                  <FoodCharacter id={id} size="100%" interactive={false} action={success ? 'jump' : 'idle'} />
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex justify-center gap-3">
            <button className="btn-big" style={{ '--c': '#FF8A2B', '--cd': '#D4640A' }} onClick={check} disabled={success}>
              <Sparkles size={22} /> CEK PIRINGKU
            </button>
            <button className="btn-big !px-4" style={{ '--c': '#6C8CF0', '--cd': '#4A68C8' }} onClick={() => (sfx.click(), setPlate([]))} aria-label="Kosongkan piring" disabled={success || plate.length === 0}>
              <Trash2 size={22} />
            </button>
          </div>
        </div>

        {/* nampan makanan */}
        <div>
          <h2 className="mb-2 text-center text-xl font-extrabold text-sky-900 md:text-left">Pilih makanan:</h2>
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {tray.map((f) => {
              const on = plate.includes(f.id)
              const k = KELOMPOK[f.kelompok]
              return (
                <button
                  key={f.id}
                  onClick={() => toggle(f.id)}
                  aria-pressed={on}
                  className={`tile flex flex-col items-center px-1 pb-1.5 pt-2 transition ${on ? 'opacity-40' : ''}`}
                  style={{ boxShadow: `0 0 0 4px ${k.warna}, 0 6px 0 rgba(31,58,95,.14)` }}
                  aria-label={`${f.nama}, ${k.label}`}
                >
                  <FoodCharacter id={f.id} size="100%" interactive={false} style={{ maxWidth: 84 }} />
                  <span className="text-base font-extrabold text-slate-700 sm:text-lg">{f.nama}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <MascotSays className="mt-5" text={msg} action={mood === 'cheer' ? 'cheer' : 'idle'} mood={mood === 'cheer' ? 'cheer' : 'happy'} burst={burst} />

      {success && (
        <div className="pop-in mt-4 rounded-[2rem] bg-white/90 p-5 text-center shadow-xl">
          <Stars n={stars} size={52} />
          <p className="mt-1 text-2xl font-extrabold text-slate-800">Piring bergizi seimbang!</p>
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
