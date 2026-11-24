import { useCallback, useEffect, useRef, useState } from 'react'
import { Volume2, Pause, Play, RotateCcw, Eye, ArrowLeft, ArrowRight, Check, X, PartyPopper, Info } from 'lucide-react'
import BodyBackground from '../components/BodyBackground'
import FoodCharacter from '../components/FoodCharacter'
import SpeechBubble from '../components/SpeechBubble'
import StarBurst from '../components/StarBurst'
import useSpeech from '../hooks/useSpeech'
import { foods, getFood, KATEGORI } from '../data/foods'
import { getMenu } from '../data/menus'
import { backgrounds } from '../data/backgrounds'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

// HALAMAN UTAMA PEMBELAJARAN: karakter makanan berbicara tentang gizinya sendiri
// di dalam "dunia organ tubuh" yang sesuai dengan manfaatnya.
export default function FoodLearning({ foodId, day }) {
  const { navigate, markFood, markDay, addStars } = useApp()
  const food = getFood(foodId) || foods[0]
  const menu = day ? getMenu(day) : null
  const list = menu ? menu.foods : foods.map((f) => f.id)
  const idx = list.indexOf(food.id)
  const bg = backgrounds[food.background]

  const sp = useSpeech()
  const [line, setLine] = useState(0)
  const [anim, setAnim] = useState('none')
  const [panel, setPanel] = useState(false)
  const [finish, setFinish] = useState(false)
  const [burst, setBurst] = useState(false)
  const stageRef = useRef(null)
  const [stage, setStage] = useState({ w: 800, h: 500 })

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setStage({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const speak = useCallback((start = 0) => {
    sp.play(food.dialog, {
      start, pitch: food.suara.pitch, rate: food.suara.rate,
      onLine: (i, l) => { setLine(i); setAnim(l.a); if (i >= 3) markFood(food.id) },
      onEnd: () => { setAnim('none'); markFood(food.id) },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [food.id])

  // mulai bercerita otomatis saat karakter muncul
  useEffect(() => {
    const t = setTimeout(() => speak(0), 650)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [food.id])

  const tall = stage.w / stage.h < 1.1
  // lebar karakter (tinggi = 1.3 x lebar) menyesuaikan ukuran panggung
  const charSize = Math.max(120, Math.min((tall ? stage.h * 0.46 : stage.h * 0.68) / 1.3, tall ? stage.w * 0.7 : 330))
  const line_ = food.dialog[line]
  const kat = KATEGORI[food.kategori]

  const onListen = () => {
    sfx.click()
    if (sp.speaking) sp.pause()
    else if (sp.paused) sp.resume()
    else speak(0)
  }
  const onRepeat = () => { sfx.click(); speak(0) }
  const onBack = () => { sfx.click(); sp.stop(); navigate(food.dinamis ? 'scan' : day ? 'menu' : 'galeri') }
  const onNext = () => {
    sfx.click(); sp.stop()
    if (food.dinamis) return navigate('belajar', { foodId: foods[0].id })
    if (idx < list.length - 1) return navigate('belajar', { foodId: list[idx + 1], day })
    if (menu) {
      markDay(menu.id); addStars(3); setBurst(true); setFinish(true)
    } else navigate('belajar', { foodId: list[0] })
  }
  const openPanel = () => { sfx.pop(); markFood(food.id); setPanel(true) }

  const btn = 'btn-mid text-white'
  return (
    <div className="flex h-full flex-col">
      {/* PANGGUNG */}
      <div ref={stageRef} className="relative min-h-0 flex-1 overflow-hidden">
        <BodyBackground type={food.background} showTarget={anim === 'point' || panel} />

        {/* judul dunia */}
        <div className="absolute left-3 top-3 z-20 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/90 px-4 py-1.5 text-lg md:text-xl font-bold shadow" style={{ color: food.warna.aksen }}>
            {food.nama} <span className="text-tinta/70 font-semibold">• {bg.judul}</span>
          </span>
          <span className="hidden sm:inline rounded-full px-3 py-1 text-sm font-bold text-white shadow" style={{ background: kat.aksen }}>{kat.label}</span>
          {food.dinamis && <span className="rounded-full bg-[#6D3FD1] px-3 py-1 text-sm font-bold text-white shadow">Dibuat AI</span>}
        </div>
        {list.length > 1 && idx >= 0 && (
          <div className="absolute right-3 top-3 z-20 rounded-full bg-white/90 px-3 py-1.5 font-bold shadow text-tinta text-sm md:text-base">
            {idx + 1} / {list.length}{menu ? ` • ${menu.hari}` : ''}
          </div>
        )}

        {/* gelembung dialog */}
        <div className={`absolute z-20 ${tall ? 'left-3 right-3 top-[3.4rem]' : 'left-4 top-16 w-[32%] min-w-[300px]'}`}>
          <SpeechBubble text={line_.t} name={food.nama} color={food.warna.aksen} />
          <div className="mt-6 flex items-center gap-2">
            {food.dialog.map((_, i) => (
              <button key={i} aria-label={`Dengar bagian ${i + 1}`} onClick={() => { sfx.click(); speak(i) }} className={`h-4 rounded-full border-2 border-white shadow transition-all ${i === line ? 'w-9' : 'w-4 opacity-80'}`} style={{ background: i <= line ? food.warna.aksen : '#fff' }} />
            ))}
            {(!sp.supported || !sp.hasIdVoice) && (
              <span title={!sp.supported ? 'Browser ini tidak mendukung suara. Baca teks di layar ya.' : 'Suara Bahasa Indonesia belum terpasang di perangkat ini. Pakai Chrome/Edge, atau pasang suara Indonesia di pengaturan perangkat.'} className="ml-1 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-tinta/80 shadow">
                <Info size={14} /> {!sp.supported ? 'Suara tidak tersedia' : 'Suara Indonesia belum terpasang'}
              </span>
            )}
          </div>
        </div>

        {/* karakter */}
        <div className={`absolute z-10 ${tall ? 'bottom-1 left-1/2 -translate-x-1/2' : 'bottom-1 left-[44%] -translate-x-1/2'}`}>
          <FoodCharacter id={food.id} size={charSize} speaking={sp.speaking} wave={anim === 'wave'} jump={anim === 'jump'} point={anim === 'point'} clickable />
        </div>
      </div>

      {/* TOMBOL */}
      <div className="relative z-20 grid grid-cols-2 gap-2 border-t-4 border-white bg-white/90 px-2 py-2 sm:grid-cols-5 md:gap-3 md:px-4">
        <button onClick={onListen} className={`${btn} bg-gradient-to-b from-[#6CC7F2] to-[#2FA6E8]`}>
          {sp.speaking ? <Pause size={22} /> : sp.paused ? <Play size={22} /> : <Volume2 size={22} />}
          {sp.speaking ? 'Jeda' : sp.paused ? 'Lanjutkan' : 'Dengarkan Suara'}
        </button>
        <button onClick={onRepeat} className={`${btn} bg-gradient-to-b from-[#B691F5] to-[#8A5CE0]`}><RotateCcw size={22} /> Ulangi Penjelasan</button>
        <button onClick={openPanel} className={`${btn} bg-gradient-to-b from-[#FFB84D] to-[#F59E0B]`}><Eye size={22} /> Lihat Manfaat</button>
        <button onClick={onBack} className={`${btn} bg-gradient-to-b from-[#8FA3B8] to-[#64788F]`}><ArrowLeft size={22} /> {food.dinamis ? 'Scan Lagi' : 'Kembali ke Menu'}</button>
        <button onClick={onNext} className={`${btn} col-span-2 sm:col-span-1 bg-gradient-to-b from-[#7FD96B] to-[#43B65A]`}>
          {idx >= list.length - 1 && menu ? 'Selesai' : 'Makanan Selanjutnya'} <ArrowRight size={22} />
        </button>
      </div>

      {/* PANEL MANFAAT */}
      {panel && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4" onClick={() => setPanel(false)}>
          <div role="dialog" aria-label={`Manfaat ${food.nama}`} className="pop-in relative w-full max-w-lg rounded-[2rem] border-8 bg-white p-5 shadow-2xl" style={{ borderColor: food.warna.aksen }} onClick={(e) => e.stopPropagation()}>
            <button aria-label="Tutup" onClick={() => setPanel(false)} className="absolute -right-3 -top-3 grid h-11 w-11 place-items-center rounded-full bg-[#E8384F] text-white border-4 border-white shadow"><X size={24} /></button>
            <div className="flex items-center gap-3">
              <FoodCharacter id={food.id} size={84} still />
              <div>
                <h2 className="text-3xl font-bold" style={{ color: food.warna.aksen }}>{food.nama}</h2>
                <p className="font-semibold text-tinta/70">{kat.label}</p>
              </div>
            </div>
            <h3 className="mt-3 text-xl font-bold">Kandungan gizi</h3>
            <div className="mt-1 flex flex-wrap gap-2">
              {food.kandungan.map((k) => <span key={k} className="rounded-full px-4 py-1 text-lg font-bold text-white" style={{ background: food.warna.aksen }}>{k}</span>)}
            </div>
            <h3 className="mt-3 text-xl font-bold">Manfaatnya</h3>
            <ul className="mt-1 space-y-1">
              {food.manfaat.map((m) => <li key={m} className="flex items-center gap-2 text-lg font-semibold"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#5FCB6B] text-white"><Check size={18} strokeWidth={4} /></span>{m}</li>)}
            </ul>
            <div className="mt-3 rounded-2xl bg-sky-50 p-3 text-lg font-semibold">Bagian tubuh: <span style={{ color: food.warna.aksen }}>{food.organ.nama}</span> ({food.organ.bagian})</div>
            <button onClick={() => setPanel(false)} className="btn-mid mt-4 w-full bg-gradient-to-b from-[#7FD96B] to-[#43B65A]">Oke, mengerti!</button>
          </div>
        </div>
      )}

      {/* SELESAI SATU HARI */}
      <StarBurst show={burst} onDone={() => setBurst(false)} count={22} />
      {finish && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4">
          <div className="pop-in w-full max-w-md rounded-[2rem] border-8 border-[#FFD43B] bg-white p-6 text-center shadow-2xl">
            <FoodCharacter id="gizi" size={140} wave jump />
            <h2 className="mt-1 flex items-center justify-center gap-2 text-3xl font-bold text-[#E8384F]"><PartyPopper /> Hore, Hebat!</h2>
            <p className="mt-1 text-xl font-semibold">Kamu sudah mengenal semua makanan hari {menu.hari}. Kamu dapat 3 bintang!</p>
            <div className="mt-4 flex flex-col gap-3">
              <button className="btn-mid bg-gradient-to-b from-[#7FD96B] to-[#43B65A]" onClick={() => { sfx.click(); navigate('menu') }}>Pilih Hari Lain</button>
              <button className="btn-mid bg-gradient-to-b from-[#B691F5] to-[#8A5CE0]" onClick={() => { sfx.click(); navigate('main') }}>Main Permainan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
