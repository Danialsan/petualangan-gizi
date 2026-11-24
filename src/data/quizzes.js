// Data permainan. Pertanyaan "Tebak Makanan" diambil otomatis dari `teka` & `petunjuk`
// di foods.js, jadi cukup edit satu tempat.
import { foods } from './foods'

export const tebakPool = foods.map((f) => ({ answer: f.id, clue: f.teka, hint: f.petunjuk }))

// Permainan 2 — pasangkan makanan dengan manfaatnya
// icon: nama ikon Lucide yang dipetakan di components/MatchGame.jsx
export const matchPool = [
  { food: 'susu', manfaat: 'Tulang dan gigi kuat', icon: 'Bone' },
  { food: 'wortel', manfaat: 'Mata sehat', icon: 'Eye' },
  { food: 'nasi', manfaat: 'Energi untuk bermain', icon: 'Zap' },
  { food: 'telur', manfaat: 'Tumbuh dan memperbaiki tubuh', icon: 'Dumbbell' },
  { food: 'bayam', manfaat: 'Darah membawa oksigen', icon: 'Droplets' },
  { food: 'pisang', manfaat: 'Jantung sehat', icon: 'Heart' },
  { food: 'tempe', manfaat: 'Otak pintar', icon: 'Brain' },
  { food: 'jeruk', manfaat: 'Tubuh punya perisai', icon: 'ShieldCheck' },
]
// 4 pasangan pertama selalu muncul di putaran pertama (sesuai kebutuhan kurikulum)
export const matchFirstRound = ['susu', 'wortel', 'nasi', 'telur']

// Permainan 3 — susun piring bergizi
// Piring seimbang: ada karbohidrat + lauk (hewani/nabati) + sayur + buah
export const piringSyarat = [
  { kunci: 'karbohidrat', label: 'sumber tenaga (nasi)', cocok: ['karbohidrat'] },
  { kunci: 'lauk', label: 'lauk (telur, ikan, tempe, ...)', cocok: ['protein hewani', 'protein nabati'] },
  { kunci: 'sayur', label: 'sayur', cocok: ['sayur'] },
  { kunci: 'buah', label: 'buah', cocok: ['buah'] },
]

export const pujian = [
  'Hebat sekali!',
  'Pintar! Kamu benar!',
  'Hore! Bintang untukmu!',
  'Wah, kamu pintar sekali!',
  'Yeay! Tepat sekali!',
]
export const semangat = [
  'Ayo coba lagi, kamu pasti bisa!',
  'Hampir benar! Yuk coba lagi!',
  'Tidak apa-apa, coba lagi ya!',
]
