import SkyBackground from '../components/SkyBackground'
import FoodCard from '../components/FoodCard'
import { foods, KATEGORI } from '../data/foods'
import { useApp } from '../context/AppContext'

// Galeri semua karakter makanan, dikelompokkan menurut jenisnya.
export default function FoodGallery() {
  const { navigate, progress } = useApp()
  const groups = Object.keys(KATEGORI).map((k) => ({ k, items: foods.filter((f) => f.kategori === k) })).filter((g) => g.items.length)
  return (
    <div className="relative h-full overflow-y-auto">
      <SkyBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-5">
        <div className="mb-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Kenali Makanan</h1>
          <p className="text-lg md:text-xl text-tinta/80">Sentuh temanmu untuk mendengar ceritanya! ({progress.foods.length} dari {foods.length} sudah dikenal)</p>
        </div>
        {groups.map(({ k, items }) => (
          <section key={k} className="mb-6">
            <h2 className="mb-2 inline-block rounded-full px-5 py-1 text-xl font-bold text-white shadow" style={{ background: KATEGORI[k].aksen }}>{KATEGORI[k].label}</h2>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 pt-3">
              {items.map((f) => <FoodCard key={f.id} food={f} onClick={() => navigate('belajar', { foodId: f.id })} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
