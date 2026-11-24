import { useCallback, useEffect, useRef, useState } from 'react'
import { Camera, ImagePlus, X, Rocket, RefreshCw, Info, Apple } from 'lucide-react'
import SkyBackground from '../components/SkyBackground'
import FoodCharacter from '../components/FoodCharacter'
import StarBurst from '../components/StarBurst'
import { useApp } from '../context/AppContext'
import { getFood, registerFood } from '../data/foods'
import { normalizeAiFood } from '../data/aiFood'
import { sfx } from '../hooks/audioEngine'

const MAX_SIDE = 768
const STEPS = ['Gizi sedang melihat makananmu…', 'Gizi mencari tahu kandungan gizinya…', 'Gizi menyiapkan petualangan di dalam tubuh…']

// Gambar (video / file) -> JPEG kecil agar cepat dikirim
function toJpeg(source, w, h) {
  const k = Math.min(1, MAX_SIDE / Math.max(w, h))
  const c = document.createElement('canvas')
  c.width = Math.round(w * k); c.height = Math.round(h * k)
  c.getContext('2d').drawImage(source, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.82)
}

const ERR = {
  not_configured: 'Fitur scan belum diaktifkan. Minta guru atau orang tua mengisi kunci API (lihat Panduan).',
  rate_limited: 'Terlalu banyak foto dalam waktu singkat. Tunggu sebentar ya.',
  too_large: 'Fotonya terlalu besar. Coba foto lagi.',
  bad_image: 'Fotonya tidak bisa dibaca. Coba foto lagi.',
}

export default function Scan() {
  const { navigate } = useApp()
  const [ready, setReady] = useState(null) // null = memeriksa
  const [mode, setMode] = useState('idle') // idle | camera | busy | result | nofood | error
  const [camErr, setCamErr] = useState('')
  const [msg, setMsg] = useState('')
  const [step, setStep] = useState(0)
  const [photo, setPhoto] = useState(null)
  const [food, setFood] = useState(null)
  const [burst, setBurst] = useState(false)
  const video = useRef(null)
  const stream = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    fetch('/api/status').then((r) => r.json()).then((j) => setReady(Boolean(j.ready))).catch(() => setReady(false))
  }, [])

  const stopCam = useCallback(() => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null }, [])
  useEffect(() => stopCam, [stopCam])

  useEffect(() => {
    if (mode !== 'busy') return
    const t = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2200)
    return () => clearInterval(t)
  }, [mode])

  const openCam = async () => {
    sfx.click(); setCamErr('')
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('unsupported')
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false })
      stream.current = s
      setMode('camera')
      requestAnimationFrame(() => { if (video.current) { video.current.srcObject = s; video.current.play().catch(() => {}) } })
    } catch {
      setCamErr('Kamera tidak bisa dibuka (izin kamera ditolak, atau alamat web bukan https). Pakai tombol "Ambil / Pilih Foto" ya.')
    }
  }
  const closeCam = () => { sfx.click(); stopCam(); setMode('idle') }

  const analyze = async (dataUrl) => {
    setPhoto(dataUrl); setStep(0); setMode('busy')
    try {
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 45000)
      const r = await fetch('/api/scan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: dataUrl }), signal: ctl.signal })
      clearTimeout(to)
      const j = await r.json().catch(() => ({}))
      if (!r.ok) { setMsg(ERR[j.error] || 'Gizi sedang kesulitan melihat. Coba lagi sebentar lagi ya.'); setMode('error'); return }
      const d = j.data
      if (!d || d.makanan === false) { sfx.oops(); setMode('nofood'); return }
      // makanan yang sudah ada di aplikasi memakai pelajaran buatan guru; selain itu pelajaran dibuat AI
      let f = d.id && getFood(String(d.id))
      if (!f || f.dinamis) { f = normalizeAiFood(d); registerFood(f) }
      sfx.correct(); setFood(f); setBurst(true); setMode('result')
    } catch (e) {
      setMsg(e.name === 'AbortError' ? 'Terlalu lama menunggu. Coba lagi ya.' : 'Tidak ada koneksi internet. Coba lagi ya.'); setMode('error')
    }
  }

  const shoot = () => {
    const v = video.current
    if (!v || !v.videoWidth) return
    sfx.pop()
    const url = toJpeg(v, v.videoWidth, v.videoHeight)
    stopCam(); analyze(url)
  }

  const onFile = async (e) => {
    const f = e.target.files?.[0]; e.target.value = ''
    if (!f) return
    try {
      const bmp = await createImageBitmap(f)
      analyze(toJpeg(bmp, bmp.width, bmp.height))
    } catch { setMsg('Fotonya tidak bisa dibaca. Coba foto lain.'); setMode('error') }
  }

  const reset = () => { sfx.click(); stopCam(); setPhoto(null); setFood(null); setMode('idle') }
  const start = () => { sfx.whoosh(); navigate('belajar', { foodId: food.id }) }

  const Gizi = ({ say, wow }) => (
    <div className="flex items-center justify-center gap-3">
      <FoodCharacter id="gizi" size={96} wave={!wow} jump={wow} wow={wow} />
      <p className="max-w-xs rounded-3xl border-4 border-white bg-white/95 px-4 py-2 text-xl font-bold text-tinta shadow">{say}</p>
    </div>
  )

  return (
    <div className="relative h-full overflow-y-auto">
      <SkyBackground />
      <StarBurst show={burst} onDone={() => setBurst(false)} count={22} />
      <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={onFile} data-testid="file" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col gap-4 px-4 py-4 pb-8">
        <h1 className="text-center text-3xl md:text-5xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Scan Makanan</h1>

        {ready === false && mode === 'idle' && (
          <div className="rounded-3xl border-4 border-[#FFB84D] bg-white p-4 text-lg font-semibold text-[#8A5A00]" role="status">
            <Info className="mb-1 inline" size={22} /> {ERR.not_configured}
            <button className="btn-mid mt-3 w-full bg-gradient-to-b from-[#7FD96B] to-[#43B65A]" onClick={() => { sfx.click(); navigate('galeri') }}><Apple size={22} /> Pilih Makanan dari Galeri</button>
          </div>
        )}

        {mode === 'idle' && (
          <>
            <Gizi say="Tunjukkan makananmu padaku, ya!" />
            <div className="grid gap-3">
              <button disabled={ready === false} onClick={openCam} className="btn-big bg-gradient-to-b from-[#FF7A8A] to-[#E8384F] glow disabled:opacity-50"><Camera size={30} /> BUKA KAMERA</button>
              <button disabled={ready === false} onClick={() => { sfx.click(); fileRef.current?.click() }} className="btn-big bg-gradient-to-b from-[#6CC7F2] to-[#2FA6E8] disabled:opacity-50"><ImagePlus size={30} /> AMBIL / PILIH FOTO</button>
            </div>
            {camErr && <p className="rounded-2xl bg-white/90 p-3 text-center font-semibold text-[#B46A00]" role="alert">{camErr}</p>}
            <p className="text-center text-sm font-semibold text-tinta/70">Foto hanya dikirim untuk dikenali dan tidak disimpan oleh aplikasi ini. Sebaiknya didampingi orang dewasa.</p>
          </>
        )}

        {mode === 'camera' && (
          <>
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-black shadow-xl" style={{ aspectRatio: '4 / 3' }}>
              <video ref={video} playsInline muted autoPlay className="h-full w-full object-cover" />
              {['left-4 top-4 border-l-8 border-t-8', 'right-4 top-4 border-r-8 border-t-8', 'left-4 bottom-4 border-l-8 border-b-8', 'right-4 bottom-4 border-r-8 border-b-8'].map((c) => <span key={c} className={`pointer-events-none absolute h-12 w-12 rounded-md border-[#FFD43B] ${c}`} />)}
            </div>
            <p className="text-center text-xl font-bold text-tinta">Arahkan ke makanan, lalu tekan tombol bulat!</p>
            <div className="flex items-center justify-center gap-6">
              <button onClick={closeCam} aria-label="Tutup kamera" className="grid h-14 w-14 place-items-center rounded-full bg-slate-500 text-white shadow"><X /></button>
              <button onClick={shoot} aria-label="Ambil foto" className="grid h-24 w-24 place-items-center rounded-full border-8 border-white bg-[#E8384F] text-white shadow-[0_8px_0_rgba(0,0,0,0.2)] active:translate-y-1"><Camera size={40} /></button>
              <span className="h-14 w-14" />
            </div>
          </>
        )}

        {mode === 'busy' && (
          <div className="flex flex-col items-center gap-3 text-center" role="status" aria-live="polite">
            {photo && <img src={photo} alt="" className="h-40 w-40 rounded-3xl border-8 border-white object-cover shadow-lg" />}
            <FoodCharacter id="gizi" size={130} jump />
            <p className="rounded-3xl border-4 border-white bg-white/95 px-5 py-2 text-xl font-bold text-tinta shadow">{STEPS[step]}</p>
            <div className="flex gap-2">{[0, 1, 2].map((i) => <span key={i} className="h-4 w-4 animate-bounce rounded-full bg-[#E8384F]" style={{ animationDelay: `${i * 0.15}s` }} />)}</div>
          </div>
        )}

        {mode === 'result' && food && (
          <div className="pop-in flex flex-col items-center gap-3 rounded-[2rem] border-8 bg-white p-5 text-center shadow-xl" style={{ borderColor: food.warna.aksen }}>
            <div className="flex items-end gap-3">
              {photo && <img src={photo} alt="Foto makananmu" className="h-24 w-24 rounded-2xl border-4 border-white object-cover shadow" />}
              <FoodCharacter id={food.id} size={150} wave jump />
            </div>
            <h2 className="text-3xl font-bold" style={{ color: food.warna.aksen }}>Aku melihat {food.nama}!</h2>
            <p className="text-lg font-semibold text-tinta/80">{food.nama} ingin bercerita tentang gizinya dan bertualang di {food.organ.nama.toLowerCase()}.</p>
            {food.dinamis && <span className="rounded-full bg-[#EFE7FF] px-3 py-1 text-sm font-bold text-[#6D3FD1]">Cerita ini dibuat oleh AI — orang dewasa sebaiknya ikut mendampingi</span>}
            <button onClick={start} className="btn-big bg-gradient-to-b from-[#FF7A8A] to-[#E8384F] glow"><Rocket size={28} /> MULAI PETUALANGAN</button>
            <button onClick={reset} className="btn-mid bg-gradient-to-b from-[#8FA3B8] to-[#64788F]"><RefreshCw size={22} /> Scan Lagi</button>
          </div>
        )}

        {mode === 'nofood' && (
          <div className="flex flex-col items-center gap-3">
            {photo && <img src={photo} alt="" className="h-32 w-32 rounded-3xl border-8 border-white object-cover shadow" />}
            <Gizi say="Hmm, aku belum melihat makanan. Coba lagi ya!" />
            <button onClick={reset} className="btn-big bg-gradient-to-b from-[#7FD96B] to-[#43B65A]"><RefreshCw size={26} /> COBA LAGI</button>
          </div>
        )}

        {mode === 'error' && (
          <div className="flex flex-col items-center gap-3">
            <Gizi say="Aduh, Gizi bingung. Coba lagi ya!" />
            <p className="rounded-2xl bg-white/90 p-3 text-center font-semibold text-[#B46A00]" role="alert">{msg}</p>
            <button onClick={reset} className="btn-big bg-gradient-to-b from-[#7FD96B] to-[#43B65A]"><RefreshCw size={26} /> COBA LAGI</button>
          </div>
        )}
      </div>
    </div>
  )
}
