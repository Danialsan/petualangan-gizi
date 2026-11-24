import { useState } from 'react'
import { ScanLine, BookOpen, Users, Pencil, Volume2, Trash2, Heart } from 'lucide-react'
import SkyBackground from '../components/SkyBackground'
import FoodCharacter from '../components/FoodCharacter'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

const Section = ({ icon: Icon, color, title, children }) => (
  <section className="rounded-[2rem] border-4 border-white bg-white/90 p-5 shadow-[0_8px_0_rgba(37,64,92,0.12)]">
    <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold" style={{ color }}><Icon /> {title}</h2>
    <div className="space-y-2 text-lg leading-snug text-tinta/90">{children}</div>
  </section>
)

export default function Guide() {
  const { resetProgress, progress } = useApp()
  const [sure, setSure] = useState(false)
  return (
    <div className="relative h-full overflow-y-auto">
      <SkyBackground />
      <div className="relative z-10 mx-auto max-w-4xl space-y-4 px-4 py-5 pb-8">
        <div className="flex items-center justify-center gap-3">
          <FoodCharacter id="gizi" size={70} still />
          <h1 className="text-3xl md:text-4xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Panduan Guru & Orang Tua</h1>
        </div>

        <Section icon={ScanLine} color="#2FA6E8" title="Fitur Scan Makanan (AI)">
          <p>Anak/guru memotret makanan, AI mengenalinya, lalu karakter makanan bercerita tentang gizinya di dalam tubuh. Makanan yang sudah ada di aplikasi memakai cerita buatan Anda; makanan lain dibuatkan cerita oleh AI (diberi label “Dibuat AI”).</p>
          <p><b>Mengaktifkan:</b> salin <code>.env.example</code> menjadi <code>.env</code>, isi <code>ANTHROPIC_API_KEY</code>, lalu jalankan ulang <code>npm run dev</code>. Kunci hanya dipakai di server, tidak masuk ke browser.</p>
          <p><b>Privasi:</b> foto dikirim ke layanan AI hanya untuk dikenali dan tidak disimpan oleh aplikasi ini. Dampingi anak, dan periksa isi cerita buatan AI sebelum dipakai di kelas.</p>
          <p>Kamera langsung memerlukan https (atau localhost). Jika tidak tersedia, tombol “Ambil / Pilih Foto” membuka kamera/galeri ponsel.</p>
        </Section>

        <Section icon={BookOpen} color="#E8384F" title="Tentang Petualangan Gizi">
          <p>Media belajar interaktif untuk anak PAUD (3–6 tahun) agar mengenal makanan bergizi, kandungan gizinya, dan manfaatnya bagi tubuh. Dikembangkan sebagai pendukung edukasi Program Makan Bergizi Gratis (MBG).</p>
          <p>Tidak perlu login. Kemajuan belajar tersimpan otomatis di perangkat ini (localStorage).</p>
        </Section>

        <Section icon={Users} color="#2FA6E8" title="Cara menggunakan bersama anak">
          <ol className="list-decimal space-y-1 pl-6">
            <li>Mulai dari <b>Menu</b>, pilih hari (Senin–Jumat) sesuai menu makan hari itu.</li>
            <li>Biarkan karakter bercerita. Anak dapat menyentuh karakter untuk membuatnya melompat.</li>
            <li>Tombol <b>Lihat Manfaat</b> menampilkan ringkasan gizi untuk didiskusikan bersama.</li>
            <li>Gunakan <b>Zat Gizi</b> untuk mengenalkan karbohidrat, protein, lemak, vitamin, mineral, serat, dan air.</li>
            <li>Akhiri dengan <b>Main</b> (3 permainan) untuk menguji ingatan anak dengan menyenangkan.</li>
          </ol>
          <p><b>Saran:</b> dampingi anak, ajak bicara ("Wortel baik untuk apa ya?"), dan batasi waktu layar sekitar 15–20 menit per sesi.</p>
        </Section>

        <Section icon={Pencil} color="#F59E0B" title="Mengubah menu & isi pelajaran">
          <p>Semua isi ada di folder <code className="rounded bg-slate-100 px-1">src/data/</code>, terpisah dari tampilan:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li><code className="rounded bg-slate-100 px-1">menus.js</code> — menu Senin–Jumat. Ganti daftar <code>foods</code> dengan id makanan, dan ubah <code>deskripsi</code>.</li>
            <li><code className="rounded bg-slate-100 px-1">foods.js</code> — kandungan gizi, manfaat, organ, dialog, dan warna tiap makanan.</li>
            <li><code className="rounded bg-slate-100 px-1">quizzes.js</code> — pasangan manfaat & aturan piring seimbang.</li>
          </ul>
          <pre className="overflow-x-auto rounded-2xl bg-slate-800 p-3 text-sm text-green-200">{`{ id: 'senin', hari: 'Senin',
  deskripsi: 'Nasi, telur, bayam, pisang',
  foods: ['nasi', 'telur', 'bayam', 'pisang'] }`}</pre>
          <p>Menambah makanan baru memerlukan satu bentuk karakter di <code className="rounded bg-slate-100 px-1">components/characterShapes.jsx</code>.</p>
        </Section>

        <Section icon={Volume2} color="#8A5CE0" title="Suara & perangkat">
          <ul className="list-disc space-y-1 pl-6">
            <li>Suara narasi memakai Web Speech API milik browser (bahasa Indonesia). Paling baik di <b>Chrome / Edge</b> dengan suara Indonesia terpasang.</li>
            <li>Bila perangkat tidak punya suara Indonesia, teks dialog tetap tampil di layar dan karakter tetap berbicara.</li>
            <li>Musik latar dan efek suara dapat dimatikan di bilah atas. Musik turun otomatis saat karakter berbicara.</li>
            <li>Tombol layar penuh tersedia di bilah atas (layar lebar).</li>
          </ul>
        </Section>

        <Section icon={Heart} color="#E8384F" title="Kemajuan belajar">
          <p>Makanan dikenal: <b>{progress.foods.length}</b> • Zat gizi: <b>{progress.nutrients.length}</b> • Hari selesai: <b>{progress.days.length}</b> • Bintang: <b>{progress.stars}</b></p>
          <button
            onClick={() => { sfx.click(); if (sure) { resetProgress(); setSure(false) } else { setSure(true); setTimeout(() => setSure(false), 4000) } }}
            className={`btn-mid ${sure ? 'bg-[#E8384F]' : 'bg-[#8FA3B8]'}`}>
            <Trash2 size={20} /> {sure ? 'Yakin? Tekan sekali lagi' : 'Ulangi dari awal (hapus progres)'}
          </button>
        </Section>
      </div>
    </div>
  )
}
