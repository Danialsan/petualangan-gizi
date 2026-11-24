import { Check } from 'lucide-react'
import FoodCharacter from './FoodCharacter'
import { KATEGORI } from '../data/foods'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

// Kartu makanan (galeri). Bisa diklik untuk belajar.
export default function FoodCard({ food, onClick, size = 120 }) {
  const { progress } = useApp()
  const learned = progress.foods.includes(food.id)
  const kat = KATEGORI[food.kategori]
  return (
    <button
      onClick={() => { sfx.click(); onClick?.(food) }}
      className="group relative rounded-[1.75rem] bg-white shadow-[0_8px_0_rgba(37,64,92,0.13)] border-4 p-2 pt-3 flex flex-col items-center transition hover:-translate-y-1 hover:shadow-[0_12px_0_rgba(37,64,92,0.13)] active:translate-y-1"
      style={{ borderColor: `${food.warna.aksen}55`, background: `linear-gradient(180deg, #fff, ${food.warna.aksen}14)` }}
      aria-label={`Belajar tentang ${food.nama}`}
    >
      {learned && (
        <span className="absolute -top-3 -right-3 grid place-items-center h-9 w-9 rounded-full bg-[#5FCB6B] text-white border-4 border-white shadow" title="Sudah dipelajari">
          <Check size={20} strokeWidth={4} />
        </span>
      )}
      <div className="transition group-hover:scale-105">
        <FoodCharacter id={food.id} size={size} still />
      </div>
      <span className="text-xl md:text-2xl font-bold mt-1" style={{ color: food.warna.aksen }}>{food.nama}</span>
      <span className="text-xs md:text-sm font-semibold rounded-full px-3 py-0.5 text-white mt-1" style={{ background: kat.aksen }}>{kat.label}</span>
    </button>
  )
}
