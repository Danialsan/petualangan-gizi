import { CheckCircle2, GraduationCap } from 'lucide-react'
import SkyBackground from '../components/SkyBackground'
import FoodCharacter from '../components/FoodCharacter'
import { menus } from '../data/menus'
import { getFood } from '../data/foods'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

// Lima kartu besar Senin–Jumat. Data diambil dari src/data/menus.js
export default function DailyMenu() {
  const { navigate, progress } = useApp()
  const start = (m) => { sfx.click(); navigate('belajar', { foodId: m.foods[0], day: m.id }) }

  return (
    <div className="relative h-full overflow-y-auto">
      <SkyBackground tone="warm" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-5">
        <div className="text-center mb-5">
          <h1 className="text-3xl md:text-5xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Pilih Menu Hari Ini</h1>
          <p className="text-lg md:text-xl text-tinta/80 mt-1">Menu Makan Bergizi dari Senin sampai Jumat. Pilih harimu!</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 pb-6">
          {menus.map((m) => {
            const done = progress.days.includes(m.id)
            return (
              <article key={m.id} className="relative flex flex-col rounded-[2rem] border-4 border-white p-4 shadow-[0_10px_0_rgba(37,64,92,0.15)]" style={{ background: `linear-gradient(160deg, ${m.warna.dari}, ${m.warna.ke})` }}>
                {done && <span className="absolute -top-3 -right-2 grid h-11 w-11 place-items-center rounded-full bg-[#5FCB6B] text-white border-4 border-white shadow" title="Sudah selesai"><CheckCircle2 size={24} /></span>}
                <h2 className="text-center text-3xl md:text-4xl font-bold" style={{ color: m.warna.teks }}>{m.hari}</h2>
                {/* ilustrasi menu: karakter-karakter makanan */}
                <div className="my-2 flex flex-wrap justify-center items-end rounded-3xl bg-white/55 px-1 pt-2 min-h-[130px]">
                  {m.foods.map((id, i) => (
                    <div key={id} className="-mx-1" style={{ marginTop: i % 2 ? 8 : 0 }}>
                      <FoodCharacter id={id} size={64} still />
                    </div>
                  ))}
                </div>
                <p className="flex-1 text-center text-lg font-semibold leading-snug" style={{ color: m.warna.teks }}>{m.deskripsi}</p>
                <button onClick={() => start(m)} className="btn-mid mt-3 w-full bg-gradient-to-b from-[#FF7A8A] to-[#E8384F] text-lg">
                  <GraduationCap size={22} /> AYO BELAJAR
                </button>
              </article>
            )
          })}
        </div>
        <p className="pb-4 text-center text-sm text-tinta/60">Guru/orang tua dapat mengganti menu di <code className="rounded bg-white/70 px-1">src/data/menus.js</code></p>
      </div>
    </div>
  )
}
