// Mengubah jawaban AI (hasil scan makanan) menjadi objek makanan yang aman dipakai halaman belajar.
// Semua isian divalidasi di sini: teks dipotong, pilihan yang tidak dikenal diganti nilai bawaan.
import { backgrounds } from './backgrounds'
import { KATEGORI } from './foods'

const str = (s, max) => String(s ?? '').replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim().slice(0, max)
const list = (a, n, max) => (Array.isArray(a) ? a : []).map((x) => str(x, max)).filter(Boolean).slice(0, n)
const AKSI = ['wave', 'jump', 'point', 'none']
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'baru'

const mix = (hex, to, t) => {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (to - v) * t))
  return '#' + ch.map((v) => v.toString(16).padStart(2, '0')).join('')
}

const ORGAN_BAWAAN = {
  pencernaan: ['Sistem Pencernaan', 'Perut dan usus'], otot: ['Otot', 'Otot badan'], jaringan: ['Jaringan Tubuh', 'Sel-sel tubuh'],
  tumbuh: ['Pertumbuhan', 'Tinggi badan'], mata: ['Mata', 'Mata'], darah: ['Peredaran Darah', 'Darah'], usus: ['Usus', 'Usus'],
  jantung: ['Jantung', 'Jantung'], imun: ['Kekebalan Tubuh', 'Perisai tubuh'], tulang: ['Tulang dan Gigi', 'Tulang dan gigi'],
  otak: ['Otak', 'Otak'], air: ['Cairan Tubuh', 'Seluruh tubuh'],
}

export function normalizeAiFood(raw) {
  const nama = str(raw?.nama, 24) || 'Makanan Baru'
  const background = Object.keys(backgrounds).includes(raw?.background) ? raw.background : 'pencernaan'
  const kategori = Object.keys(KATEGORI).includes(raw?.kategori) ? raw.kategori : 'lainnya'
  const hex = /^#[0-9a-fA-F]{6}$/.test(raw?.warna) ? raw.warna : '#FF9F43'

  let dialog = (Array.isArray(raw?.dialog) ? raw.dialog : [])
    .map((d) => ({ t: str(d?.t, 150), a: AKSI.includes(d?.a) ? d.a : 'none' }))
    .filter((d) => d.t).slice(0, 7)
  if (dialog.length < 3) {
    dialog = [
      { t: `Halo teman-teman! Aku ${nama}!`, a: 'wave' },
      { t: 'Aku punya gizi untuk tubuhmu.', a: 'none' },
      { t: 'Lihat! Aku bertualang ke dalam tubuhmu.', a: 'point' },
      { t: 'Yuk, makan makanan sehat yang beragam!', a: 'wave' },
    ]
  }
  if (!dialog.some((d) => d.a === 'point')) dialog[Math.min(2, dialog.length - 1)].a = 'point'

  const [on, ob] = ORGAN_BAWAAN[background]
  return {
    id: `ai-${slug(nama)}`, dinamis: true, model: 'generik',
    nama, kategori, background,
    kandungan: list(raw?.kandungan, 3, 22).length ? list(raw?.kandungan, 3, 22) : ['Gizi'],
    manfaat: list(raw?.manfaat, 3, 60).length ? list(raw?.manfaat, 3, 60) : ['Baik untuk tubuhmu'],
    organ: { nama: str(raw?.organ?.nama, 40) || on, bagian: str(raw?.organ?.bagian, 40) || ob },
    warna: { utama: hex, terang: mix(hex, 255, 0.55), gelap: mix(hex, 0, 0.3), aksen: mix(hex, 0, 0.18) },
    suara: { pitch: 1.5, rate: 0.9 },
    dialog,
  }
}
