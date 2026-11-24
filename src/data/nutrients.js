// Data halaman "Mengenal Gizi". `karakter` = id karakter yang menjelaskan (lihat FoodCharacter.jsx)
export const nutrients = [
  {
    id: 'karbohidrat', nama: 'Karbohidrat', karakter: 'nasi', ikon: 'Zap',
    warna: { dari: '#FFE08A', ke: '#FFB84D', aksen: '#F59E0B' },
    contoh: ['nasi', 'pisang'], manfaat: 'Memberi tenaga untuk bermain.',
    dialog: ['Halo! Aku Karbohidrat dari Nasi!', 'Aku memberi tenaga supaya kamu kuat bermain.', 'Aku ada di nasi dan pisang.'],
  },
  {
    id: 'protein', nama: 'Protein', karakter: 'telur', ikon: 'Dumbbell',
    warna: { dari: '#FFD1DC', ke: '#FF8FA3', aksen: '#E11D48' },
    contoh: ['telur', 'ikan', 'ayam', 'tempe', 'tahu'], manfaat: 'Membuat badan tumbuh dan kuat.',
    dialog: ['Halo! Aku Protein dari Telur!', 'Aku membuat badanmu tumbuh dan otot kuat.', 'Aku ada di telur, ikan, ayam, tempe, dan tahu.'],
  },
  {
    id: 'lemak', nama: 'Lemak', karakter: 'ikan', ikon: 'Droplets',
    warna: { dari: '#FFF3B0', ke: '#FFD43B', aksen: '#CA8A04' },
    contoh: ['ikan', 'telur', 'susu'], manfaat: 'Menyimpan tenaga dan menghangatkan badan.',
    dialog: ['Halo! Aku Lemak yang baik dari Ikan!', 'Aku menyimpan tenaga dan menghangatkan badan.', 'Makan secukupnya saja ya!'],
  },
  {
    id: 'vitamin', nama: 'Vitamin', karakter: 'wortel', ikon: 'Sparkles',
    warna: { dari: '#FFD8A8', ke: '#FF9F43', aksen: '#EA580C' },
    contoh: ['wortel', 'jeruk', 'bayam', 'pepaya'], manfaat: 'Menjaga mata, kulit, dan daya tahan tubuh.',
    dialog: ['Halo! Aku Vitamin dari Wortel!', 'Aku menjaga mata dan membuat tubuh tidak mudah sakit.', 'Aku ada di sayur dan buah.'],
  },
  {
    id: 'mineral', nama: 'Mineral', karakter: 'susu', ikon: 'Bone',
    warna: { dari: '#CFE8FF', ke: '#8CC8F7', aksen: '#2563EB' },
    contoh: ['susu', 'bayam', 'tahu'], manfaat: 'Membuat tulang, gigi, dan darah sehat.',
    dialog: ['Halo! Aku Mineral dari Susu!', 'Aku membuat tulang dan gigimu kuat.', 'Ada juga zat besi di bayam untuk darah.'],
  },
  {
    id: 'serat', nama: 'Serat', karakter: 'brokoli', ikon: 'Sprout',
    warna: { dari: '#C9F2B4', ke: '#7AD36A', aksen: '#15803D' },
    contoh: ['brokoli', 'kangkung', 'pepaya'], manfaat: 'Membuat perut nyaman dan lancar.',
    dialog: ['Halo! Aku Serat dari Brokoli!', 'Aku membuat perutmu nyaman.', 'Aku ada di sayur dan buah.'],
  },
  {
    id: 'air', nama: 'Air', karakter: 'air', ikon: 'Droplets',
    warna: { dari: '#C7F0FF', ke: '#5EC8F5', aksen: '#0284C7' },
    contoh: ['semangka', 'jeruk'], manfaat: 'Membuat badan segar dan tidak haus.',
    dialog: ['Halo! Aku Air!', 'Aku membuat badanmu segar. Aku mengalir di dalam darah juga.', 'Ayo minum air putih setiap hari!'],
  },
]
