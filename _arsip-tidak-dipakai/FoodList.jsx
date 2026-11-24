import { useState } from 'react'
import { useApp } from '../context/AppContext'
import FoodCard from '../components/FoodCard'
import MascotSays from '../components/MascotSays'
import { FOODS, KELOMPOK } from '../data/foods'
import { sfx } from '../lib/audio'

export default function FoodList() {
  const { navigate, progress } = useApp()
  const [filter, setFilter] = useState('semua')
  const list = filter === 'semua' ? FOODS : FOODS.filter((f) => f.kelompok === filter)

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-gradient-to-b from-emerald-100 via-sky-100 to-yellow-50 px-4 pb-8 pt-5">
      <div className="mx-auto max-w-6xl">
        <MascotSays text="Ayo kenali teman-teman makanan! Sentuh salah satu untuk belajar." size={90} />
        <h1 className="mb-3 text-center text-3xl font-extrabold text-emerald-900 sm:text-4xl">Kenali Makanan</h1>

        <div className="mb-5 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Kelompok makanan">
          {[['semua', { label: 'Semua', warna: '#3FB6E8' }], ...Object.entries(KELOMPOK)].map(([key, k]) => {
            const on = filter === key
            return (
              <button
                key={key}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  sfx.click()
                  setFilter(key)
                }}
                className="rounded-full px-4 py-2 text-base font-extrabold shadow-md transition active:scale-95"
                style={on ? { background: k.warna, color: '#fff' } : { background: '#fff', color: k.warna }}
              >
                {k.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {list.map((f) => (
            <FoodCard key={f.id} food={f} learned={progress.learned.includes(f.id)} onOpen={() => navigate(`/belajar/${f.id}`)} />
          ))}
        </div>
      </div>
    </div>
  )
}
