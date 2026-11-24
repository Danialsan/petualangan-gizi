import { useState } from 'react'
import { RotateCcw, CheckCircle2 } from 'lucide-react'
import FoodCharacter from './FoodCharacter'
import StarBurst from './StarBurst'
import useSpeech from '../hooks/useSpeech'
import { foods, getFood } from '../data/foods'
import { piringSyarat, pujian } from '../data/quizzes'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const pick = (a) => a[Math.floor(Math.random() * a.length)]
const byKat = (ks) => shuffle(foods.filter((f) => ks.includes(f.kategori)))

// rak berisi beragam makanan (minimal ada tiap golongan), diacak
function makeShelf() {
  const ids = [
    ...byKat(['karbohidrat']).slice(0, 1),
    ...byKat(['protein hewani', 'protein nabati']).slice(0, 3),
    ...byKat(['sayur']).slice(0, 3),
    ...byKat(['buah']).slice(0, 3),
    ...byKat(['susu']).slice(0, 1),
  ].map((f) => f.id)
  return shuffle(ids)
}
const SLOTS = [[50, 24], [24, 50], [76, 50], [34, 78], [66, 78]]

// PERMAINAN 3 — Susun Piring Bergizi
export default function PlateGame({ onExit }) {
  const { addStars, setGameBest } = useApp()
  const [shelf, setShelf] = useState(makeShelf)
  const [plate, setPlate] = useState([])
  const [hintKey, setHintKey] = useState(null)
  const [msg, setMsg] = useState('Ambil makanan dari rak dan taruh di piring. Buatlah piring yang seimbang!')
  const [ok, setOk] = useState(false)
  const [burst, setBurst] = useState(false)
  const sp = useSpeech()

  const add = (id) => {
    if (ok || plate.includes(id)) return
    if (plate.length >= 5) { sfx.oops(); setMsg('Piringnya sudah penuh. Ketuk makanan di piring untuk mengambilnya lagi.'); return }
    sfx.pop(); setPlate([...plate, id]); setHintKey(null)
  }
  const remove = (id) => { if (ok) return; sfx.click(); setPlate(plate.filter((x) => x !== id)); setHintKey(null) }

  const check = () => {
    sfx.click()
    const cats = plate.map((id) => getFood(id).kategori)
    const missing = piringSyarat.filter((s) => !cats.some((c) => s.cocok.includes(c)))
    if (plate.length === 0) { setMsg('Piringmu masih kosong. Yuk, pilih makanan dulu!'); return }
    if (missing.length === 0) {
      sfx.correct(); setOk(true); setBurst(true)
      const bonus = cats.includes('susu') ? 1 : 0
      addStars(2 + bonus); setGameBest('piring', 2 + bonus)
      const t = `${pick(pujian)} Piringmu lengkap dan seimbang. Ada tenaga, lauk, sayur, dan buah!`
      setMsg(t); sp.play([{ t }], { pitch: 1.6, rate: 0.92 })
    } else {
      sfx.oops()
      const m = missing[0]
      setHintKey(m.kunci)
      const t = `Hampir! Piringmu belum ada ${m.label}. Lihat yang berkedip di rak ya!`
      setMsg(t); sp.play([{ t }], { pitch: 1.55, rate: 0.9 })
    }
  }
  const again = () => { sfx.click(); setShelf(makeShelf()); setPlate([]); setOk(false); setHintKey(null); setMsg('Ayo susun piring baru!') }
  const hintCats = hintKey ? piringSyarat.find((s) => s.kunci === hintKey).cocok : []

  return (
    <div className="mx-auto max-w-5xl pb-6">
      <StarBurst show={burst} onDone={() => setBurst(false)} />
      <h2 className="text-center text-3xl md:text-4xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Susun Piring Bergizi</h2>
      <div className="mx-auto my-3 flex max-w-2xl items-center gap-3 rounded-3xl border-4 border-white bg-white/90 p-3 shadow">
        <FoodCharacter id="gizi" size={64} speaking={sp.speaking} jump={ok} still />
        <p className="text-lg md:text-xl font-semibold">{msg}</p>
      </div>

      <div className="grid items-center gap-4 md:grid-cols-2">
        {/* piring */}
        <div className="mx-auto">
          <div className="relative h-[300px] w-[300px] md:h-[380px] md:w-[380px] rounded-full border-[14px] border-white bg-gradient-to-br from-[#FFFDF5] to-[#F1E9D2] shadow-[0_14px_0_rgba(37,64,92,0.18),inset_0_0_30px_rgba(0,0,0,0.08)]">
            <div className="absolute inset-6 rounded-full border-4 border-dashed border-[#E6D9B5]" />
            {plate.length === 0 && <span className="absolute inset-0 grid place-items-center px-14 text-center text-xl font-bold text-[#B9A66A]">Taruh makanan di sini</span>}
            {plate.map((id, k) => (
              <button key={id} onClick={() => remove(id)} aria-label={`Ambil ${getFood(id).nama} dari piring`} className="pop-in absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${SLOTS[k][0]}%`, top: `${SLOTS[k][1]}%` }}>
                <FoodCharacter id={id} size={window.innerWidth < 640 ? 62 : 80} still />
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {!ok ? (
              <button onClick={check} className="btn-big bg-gradient-to-b from-[#7FD96B] to-[#43B65A] glow"><CheckCircle2 size={28} /> Cek Piringku!</button>
            ) : (
              <>
                <button onClick={again} className="btn-mid bg-gradient-to-b from-[#7FD96B] to-[#43B65A]"><RotateCcw size={22} /> Main Lagi</button>
                <button onClick={onExit} className="btn-mid bg-gradient-to-b from-[#8FA3B8] to-[#64788F]">Pilih Permainan Lain</button>
              </>
            )}
          </div>
        </div>

        {/* rak makanan */}
        <div className="rounded-[2rem] border-4 border-white bg-white/70 p-3 shadow">
          <h3 className="mb-1 text-center text-xl font-bold">Rak Makanan</h3>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {shelf.map((id) => {
              const f = getFood(id)
              const used = plate.includes(id)
              const hint = hintCats.includes(f.kategori) && !used
              return (
                <button key={id} onClick={() => add(id)} disabled={used} aria-label={`Taruh ${f.nama} di piring`}
                  className={`flex flex-col items-center rounded-2xl border-4 bg-white p-1 transition ${used ? 'opacity-30' : 'hover:-translate-y-1'} ${hint ? 'glow scale-105 border-[#FFD43B]' : 'border-transparent'}`}>
                  <FoodCharacter id={id} size={window.innerWidth < 640 ? 54 : 66} still />
                  <span className="text-sm md:text-base font-bold" style={{ color: f.warna.aksen }}>{f.nama}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
