// ============================================================
// MENU HARIAN SENIN–JUMAT
// Ganti isi `foods` dengan id makanan dari src/data/foods.js
// agar sesuai dengan menu Makan Bergizi Gratis (MBG) yang sebenarnya.
// `deskripsi` adalah teks yang tampil di kartu.
// ============================================================

export const menus = [
  {
    id: 'senin', hari: 'Senin',
    deskripsi: 'Nasi, telur, sayur bayam, dan buah pisang',
    foods: ['nasi', 'telur', 'bayam', 'pisang'],
    warna: { dari: '#FFE08A', ke: '#FFB84D', teks: '#8A4B00' },
  },
  {
    id: 'selasa', hari: 'Selasa',
    deskripsi: 'Nasi, ikan, wortel, dan buah pepaya',
    foods: ['nasi', 'ikan', 'wortel', 'pepaya'],
    warna: { dari: '#B9ECFF', ke: '#6CC7F2', teks: '#0B4F73' },
  },
  {
    id: 'rabu', hari: 'Rabu',
    deskripsi: 'Nasi, ayam, sayur brokoli, dan buah jeruk',
    foods: ['nasi', 'ayam', 'brokoli', 'jeruk'],
    warna: { dari: '#C6F2B4', ke: '#7AD36A', teks: '#1B5E20' },
  },
  {
    id: 'kamis', hari: 'Kamis',
    deskripsi: 'Nasi, tempe, sayur kangkung, dan buah semangka',
    foods: ['nasi', 'tempe', 'kangkung', 'semangka'],
    warna: { dari: '#FFC6D0', ke: '#FF8FA3', teks: '#7A1630' },
  },
  {
    id: 'jumat', hari: 'Jumat',
    deskripsi: 'Nasi, telur, tahu, sayur wortel, dan buah jeruk',
    foods: ['nasi', 'telur', 'tahu', 'wortel', 'jeruk'],
    warna: { dari: '#E2D0FF', ke: '#B691F5', teks: '#4B2A8A' },
  },
]

export const getMenu = (id) => menus.find((m) => m.id === id)
