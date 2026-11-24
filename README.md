# Petualangan Gizi — Kenali Makanan, Kenali Manfaatnya!

Media belajar gizi interaktif untuk anak PAUD (3–6 tahun), mendukung program Makan Bergizi Gratis.
React + Vite + Tailwind CSS (JavaScript/JSX), ikon Lucide, suara via Web Speech API.

## Menjalankan
```bash
npm install
npm run dev        # buka alamat yang tampil (mis. http://localhost:5173)
npm run build      # hasil produksi ada di folder dist/
```

## Fitur Scan Makanan (AI)
1. `cp .env.example .env` lalu isi `ANTHROPIC_API_KEY` (kunci hanya dipakai di server).
2. `npm run dev` — halaman **Scan** memotret makanan, server (`server/scan.js`) meminta Claude (vision) mengenalinya.
3. Makanan yang dikenal → memakai pelajaran di `foods.js`; makanan lain → cerita dibuat AI (label "Dibuat AI", divalidasi di `src/data/aiFood.js`).
4. Produksi: `npm run build && npm start` (server/index.js melayani dist + API). Kamera langsung butuh https/localhost.

## Mengganti menu Senin–Jumat
Edit `src/data/menus.js` — daftar `foods` tiap hari berisi id makanan dari `src/data/foods.js`.

## Menambah / mengubah makanan
Edit `src/data/foods.js` (nama, gizi, manfaat, organ, latar, dialog, warna, suara).
Bentuk karakter ada di `src/components/characterShapes.jsx`, latar organ di `src/components/BodyBackground.jsx`.

## Catatan
- Suara memakai suara Bahasa Indonesia bawaan perangkat. Jika tidak ada, dialog tetap tampil sebagai teks.
- Progres belajar tersimpan di localStorage (tanpa login). Reset ada di halaman Panduan.
- Alamat memakai hash (`#/belajar/wortel/selasa`) sehingga bisa dibagikan dan tombol kembali browser berfungsi.
- `_arsip-tidak-dipakai/` berisi kode sisa yang tidak terhubung ke aplikasi; aman dihapus.
# petualangan-gizi
