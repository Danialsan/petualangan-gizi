// Bentuk tubuh setiap karakter (SVG prosedural, gaya "3D" lewat gradien radial,
// sorotan cahaya, dan bayangan). Koordinat dalam viewBox 200 x 260.
// Tiap fungsi menerima warna `c` ({utama, gelap, terang}) dan prefix id unik `u`.
// Mengembalikan { defs, body, face:{x,y,s}, arms:{y,lx,rx}, legs:{y,gap}, overBody }.

const sphere = (u, c, id = 'b') => (
  <radialGradient id={`${u}${id}`} cx="32%" cy="26%" r="85%">
    <stop offset="0" stopColor={c.terang} />
    <stop offset="0.5" stopColor={c.utama} />
    <stop offset="1" stopColor={c.gelap} />
  </radialGradient>
)
const side = (u, c, id = 'h') => (
  <linearGradient id={`${u}${id}`} x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor={c.terang} />
    <stop offset="0.45" stopColor={c.utama} />
    <stop offset="1" stopColor={c.gelap} />
  </linearGradient>
)
const shine = (x, y, rx = 16, ry = 9, rot = -30) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity="0.55" transform={`rotate(${rot} ${x} ${y})`} />
)

export const shapes = {
  // ---------- NASI (nasi di mangkuk) ----------
  nasi: (c, u) => ({
    defs: <>{sphere(u, c)}<linearGradient id={`${u}bowl`} x1="0" x2="1"><stop offset="0" stopColor="#8EC9FF" /><stop offset="0.5" stopColor="#3B82F6" /><stop offset="1" stopColor="#1E4FB5" /></linearGradient></>,
    body: (
      <>
        <path d="M30 156 C28 70 70 36 100 36 C130 36 172 70 170 156Z" fill={`url(#${u}b)`} />
        {[[60, 80, 20], [80, 56, -30], [112, 54, 30], [140, 82, -20], [50, 118, 40], [150, 120, -40], [100, 40, 0], [70, 140, 10], [132, 142, -10], [100, 74, 15]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="9" ry="5" fill="#fff" stroke={c.gelap} strokeOpacity=".35" strokeWidth="1.2" transform={`rotate(${r} ${x} ${y})`} />
        ))}
        {shine(74, 62, 14, 8, -35)}
        <path d="M24 150 H176 Q172 200 100 204 Q28 200 24 150Z" fill={`url(#${u}bowl)`} />
        <ellipse cx="100" cy="150" rx="76" ry="9" fill="#BFE0FF" />
        <path d="M44 172 Q100 190 156 172" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".75" />
        <circle cx="62" cy="186" r="4" fill="#fff" opacity=".6" /><circle cx="100" cy="190" r="4" fill="#fff" opacity=".6" /><circle cx="138" cy="186" r="4" fill="#fff" opacity=".6" />
      </>
    ),
    face: { x: 100, y: 106, s: 1 }, arms: { y: 112, lx: 32, rx: 168 }, legs: { y: 200, gap: 28 },
  }),

  // ---------- TELUR ----------
  telur: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        <path d="M100 30 C146 30 174 100 174 142 C174 182 142 202 100 202 C58 202 26 182 26 142 C26 100 54 30 100 30Z" fill={`url(#${u}b)`} />
        {[[56, 98], [148, 90], [150, 160], [52, 168], [100, 188], [122, 52]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4 + (i % 2)} fill={c.gelap} opacity=".35" />)}
        {shine(70, 66, 15, 9, -40)}
      </>
    ),
    face: { x: 100, y: 124, s: 1.05 }, arms: { y: 130, lx: 30, rx: 170 }, legs: { y: 200, gap: 24 },
  }),

  // ---------- IKAN ----------
  ikan: (c, u) => ({
    defs: <>{sphere(u, c)}<linearGradient id={`${u}fin`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB067" /><stop offset="1" stopColor="#FF7A3D" /></linearGradient></>,
    body: (
      <>
        <path d="M150 122 L196 86 Q184 122 196 160Z" fill={`url(#${u}fin)`} stroke="#E4601F" strokeWidth="2" strokeLinejoin="round" />
        <path d="M66 66 Q96 14 132 62Z" fill={`url(#${u}fin)`} stroke="#E4601F" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="96" cy="124" rx="70" ry="68" fill={`url(#${u}b)`} />
        <path d="M30 140 Q96 214 162 140 Q150 192 96 192 Q42 192 30 140Z" fill="#fff" opacity=".35" />
        {[[110, 150], [132, 138], [90, 162], [120, 168], [140, 152], [74, 150]].map(([x, y], i) => <path key={i} d={`M${x - 9} ${y} Q${x} ${y - 10} ${x + 9} ${y}`} stroke="#fff" strokeOpacity=".55" strokeWidth="2.2" fill="none" strokeLinecap="round" />)}
        <path d="M44 110 Q54 124 44 140" stroke={c.gelap} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
        {shine(64, 82, 16, 9, -40)}
      </>
    ),
    face: { x: 92, y: 116, s: 1 }, arms: { y: 138, lx: 28, rx: 164 }, legs: { y: 190, gap: 24 },
  }),

  // ---------- AYAM (paha ayam goreng) ----------
  ayam: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        {/* tulang */}
        <path d="M126 76 L154 34" stroke="#E8D6A8" strokeWidth="19" strokeLinecap="round" />
        <path d="M126 76 L154 34" stroke="#FFF7E3" strokeWidth="14" strokeLinecap="round" />
        <circle cx="150" cy="24" r="12" fill="#FFF7E3" stroke="#E8D6A8" strokeWidth="2" />
        <circle cx="168" cy="40" r="12" fill="#FFF7E3" stroke="#E8D6A8" strokeWidth="2" />
        {/* daging: runcing ke arah tulang, besar di bawah */}
        <path d="M122 64 C142 66 152 86 164 112 C178 146 170 184 138 198 C108 212 66 206 40 176 C20 150 28 104 58 80 C76 66 100 60 122 64Z" fill={`url(#${u}b)`} />
        {/* kertas pembungkus tulang */}
        <path d="M112 78 L134 50 L158 66 L138 92Z" fill="#FFFFFF" stroke="#E8384F" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M120 70 L146 88 M127 62 L151 80" stroke="#E8384F" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
        {/* kulit renyah */}
        {[[52, 112, 8], [150, 124, 7], [60, 172, 7], [136, 176, 8], [96, 196, 6], [164, 152, 5], [72, 90, 6]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill={c.gelap} opacity=".45" />)}
        {shine(64, 108, 16, 9, -40)}
      </>
    ),
    face: { x: 94, y: 140, s: 1 }, arms: { y: 138, lx: 30, rx: 168 }, legs: { y: 200, gap: 24 },
  }),

  // ---------- WORTEL ----------
  wortel: (c, u) => ({
    defs: <>{side(u, c)}</>,
    body: (
      <>
        <path d="M100 56 C78 22 66 12 54 18 C66 32 82 44 100 56Z" fill="#3FBF4F" stroke="#1E7F34" strokeWidth="2" />
        <path d="M100 56 C100 20 104 8 114 4 C118 22 112 40 100 56Z" fill="#5FD36B" stroke="#1E7F34" strokeWidth="2" />
        <path d="M100 56 C124 24 138 16 150 22 C138 34 120 46 100 56Z" fill="#3FBF4F" stroke="#1E7F34" strokeWidth="2" />
        <path d="M50 62 C50 42 150 42 150 62 C150 122 126 176 100 208 C74 176 50 122 50 62Z" fill={`url(#${u}h)`} />
        {[[62, 92, 22], [138, 100, 20], [74, 152, 16], [126, 150, 16], [92, 184, 10]].map(([x, y, w], i) => <path key={i} d={`M${x - w / 2} ${y} Q${x} ${y + 5} ${x + w / 2} ${y}`} stroke={c.gelap} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".5" />)}
        {shine(70, 78, 10, 18, 15)}
      </>
    ),
    face: { x: 100, y: 104, s: 0.95 }, arms: { y: 100, lx: 50, rx: 150 }, legs: { y: 196, gap: 9 },
  }),

  // ---------- BAYAM ----------
  bayam: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        <path d="M94 196 L92 214 Q100 218 108 214 L106 196Z" fill="#7BC96F" stroke={c.gelap} strokeWidth="2" />
        <path d="M100 30 C152 48 182 100 162 152 C150 182 124 198 100 202 C76 198 50 182 38 152 C18 100 48 48 100 30Z" fill={`url(#${u}b)`} />
        <path d="M100 200 L100 56 M100 160 L66 128 M100 160 L134 128 M100 118 L70 94 M100 118 L130 94" stroke={c.terang} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".55" />
        {shine(66, 70, 16, 8, -50)}
      </>
    ),
    face: { x: 100, y: 112, s: 1 }, arms: { y: 124, lx: 40, rx: 160 }, legs: { y: 212, gap: 20 },
  }),

  // ---------- BROKOLI ----------
  brokoli: (c, u) => ({
    defs: <>{sphere(u, c)}<linearGradient id={`${u}st`} x1="0" x2="1"><stop offset="0" stopColor="#E3F6B8" /><stop offset="1" stopColor="#A8D86A" /></linearGradient></>,
    body: (
      <>
        <path d="M70 120 L130 120 L138 198 Q100 208 62 198Z" fill={`url(#${u}st)`} stroke="#8CC056" strokeWidth="2" />
        {[[60, 96, 34], [140, 96, 34], [100, 60, 42], [70, 62, 30], [130, 62, 30], [100, 112, 36], [44, 118, 24], [156, 118, 24], [78, 120, 26], [122, 120, 26]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={`url(#${u}b)`} stroke={c.gelap} strokeOpacity=".4" strokeWidth="1.5" />
        ))}
        {[[70, 50], [112, 40], [140, 84], [50, 96]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#fff" opacity=".4" />)}
      </>
    ),
    face: { x: 100, y: 128, s: 0.95 }, arms: { y: 148, lx: 62, rx: 138 }, legs: { y: 198, gap: 20 },
  }),

  // ---------- PISANG ----------
  pisang: (c, u) => ({
    defs: <linearGradient id={`${u}h`} gradientUnits="userSpaceOnUse" x1="62" y1="0" x2="148" y2="0"><stop offset="0" stopColor={c.terang} /><stop offset="0.45" stopColor={c.utama} /><stop offset="1" stopColor={c.gelap} /></linearGradient>,
    body: (
      <>
        <path d="M86 52 Q134 118 90 184" stroke="#B8860B" strokeWidth="88" strokeLinecap="round" fill="none" />
        <path d="M86 52 Q134 118 90 184" stroke={`url(#${u}h)`} strokeWidth="80" strokeLinecap="round" fill="none" />
        <rect x="76" y="14" width="22" height="26" rx="7" fill="#8A5A2B" transform="rotate(-8 86 28)" />
        <circle cx="92" cy="198" r="9" fill="#5A3A1A" />
        <path d="M70 72 Q104 112 78 170" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".4" />
      </>
    ),
    face: { x: 108, y: 120, s: 1 }, arms: { y: 124, lx: 54, rx: 160 }, legs: { y: 196, gap: 20 },
  }),

  // ---------- JERUK ----------
  jeruk: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        <circle cx="100" cy="124" r="76" fill={`url(#${u}b)`} />
        {Array.from({ length: 22 }).map((_, i) => {
          const a = i * 2.4, r = 20 + ((i * 37) % 52)
          return <circle key={i} cx={100 + Math.cos(a) * r} cy={124 + Math.sin(a) * r} r="1.8" fill={c.gelap} opacity=".35" />
        })}
        <path d="M100 52 C112 30 138 30 148 40 C136 56 116 60 100 52Z" fill="#4CC24F" stroke="#23802E" strokeWidth="2" />
        <rect x="96" y="44" width="8" height="14" rx="4" fill="#6B4A1E" />
        {shine(66, 84, 17, 10, -40)}
      </>
    ),
    face: { x: 100, y: 124, s: 1.05 }, arms: { y: 130, lx: 26, rx: 174 }, legs: { y: 196, gap: 24 },
  }),

  // ---------- SUSU (kotak susu) ----------
  susu: (c, u) => ({
    defs: <>{side(u, c)}<linearGradient id={`${u}top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#CFE3FA" /></linearGradient></>,
    body: (
      <>
        <path d="M48 80 L74 46 L126 46 L152 80Z" fill={`url(#${u}top)`} stroke="#9DBFE6" strokeWidth="2" strokeLinejoin="round" />
        <rect x="104" y="36" width="24" height="12" rx="4" fill="#3B82F6" />
        <rect x="46" y="78" width="108" height="124" rx="12" fill={`url(#${u}h)`} stroke="#9DBFE6" strokeWidth="2" />
        <path d="M46 168 H154 V190 Q154 202 142 202 H58 Q46 202 46 190Z" fill="#3B82F6" />
        <text x="100" y="192" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="17" fill="#fff" letterSpacing="2">SUSU</text>
        <path d="M54 86 q14 -2 12 14 q-2 12 -14 8z" fill="#5B8FD6" opacity=".5" />
        <path d="M146 150 q-12 2 -10 -12 q4 -10 14 -6z" fill="#5B8FD6" opacity=".5" />
        <rect x="52" y="84" width="8" height="70" rx="4" fill="#fff" opacity=".6" />
      </>
    ),
    face: { x: 100, y: 124, s: 0.95 }, arms: { y: 130, lx: 46, rx: 154 }, legs: { y: 202, gap: 24 },
  }),

  // ---------- TEMPE ----------
  tempe: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        <rect x="34" y="52" width="132" height="146" rx="34" fill={`url(#${u}b)`} />
        {Array.from({ length: 34 }).map((_, i) => {
          const x = 48 + ((i * 53) % 106), y = 66 + ((i * 37) % 118)
          return <ellipse key={i} cx={x} cy={y} rx="5" ry="3.6" fill={i % 3 ? c.terang : c.gelap} opacity={i % 3 ? 0.7 : 0.35} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} />
        })}
        <path d="M34 160 Q100 186 166 160 L166 176 Q166 198 140 198 H60 Q34 198 34 176Z" fill="#4FB04F" stroke="#2A7A2E" strokeWidth="2" />
        <path d="M60 172 L52 196 M100 178 L100 198 M140 172 L148 196" stroke="#2A7A2E" strokeWidth="2" opacity=".6" />
        {shine(62, 72, 14, 8, -35)}
      </>
    ),
    face: { x: 100, y: 112, s: 1 }, arms: { y: 118, lx: 34, rx: 166 }, legs: { y: 198, gap: 26 },
  }),

  // ---------- TAHU (kubus) ----------
  tahu: (c, u) => ({
    defs: <>{sphere(u, c)}<linearGradient id={`${u}sd`} x1="0" x2="1"><stop offset="0" stopColor={c.utama} /><stop offset="1" stopColor={c.gelap} /></linearGradient></>,
    body: (
      <>
        <path d="M38 70 L62 44 L178 44 L156 70Z" fill={c.terang} stroke={c.gelap} strokeOpacity=".5" strokeWidth="2" strokeLinejoin="round" />
        <path d="M156 70 L178 44 L178 168 L156 196Z" fill={`url(#${u}sd)`} stroke={c.gelap} strokeOpacity=".5" strokeWidth="2" strokeLinejoin="round" />
        <rect x="36" y="68" width="122" height="130" rx="14" fill={`url(#${u}b)`} stroke={c.gelap} strokeOpacity=".5" strokeWidth="2" />
        {[[54, 86], [140, 92], [56, 176], [138, 176], [100, 84]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill={c.gelap} opacity=".35" />)}
        {shine(60, 90, 12, 7, -35)}
      </>
    ),
    face: { x: 97, y: 130, s: 1 }, arms: { y: 134, lx: 36, rx: 160 }, legs: { y: 196, gap: 26 },
  }),

  // ---------- PEPAYA (belah) ----------
  pepaya: (c, u) => ({
    defs: <>{sphere(u, c)}<radialGradient id={`${u}in`} cx="50%" cy="35%" r="70%"><stop offset="0" stopColor="#FF8A4C" /><stop offset="1" stopColor="#E8501F" /></radialGradient></>,
    body: (
      <>
        <path d="M100 30 C150 36 176 96 170 140 C164 184 134 204 100 204 C66 204 36 184 30 140 C24 96 50 36 100 30Z" fill={`url(#${u}b)`} />
        <ellipse cx="100" cy="166" rx="40" ry="30" fill={`url(#${u}in)`} />
        {[[80, 160], [96, 172], [114, 160], [124, 174], [88, 180], [106, 158], [70, 172]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="4.5" ry="5.5" fill="#2B1A12" />)}
        {shine(66, 64, 14, 8, -40)}
      </>
    ),
    face: { x: 100, y: 108, s: 1 }, arms: { y: 118, lx: 32, rx: 168 }, legs: { y: 202, gap: 26 },
  }),

  // ---------- KANGKUNG ----------
  kangkung: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        <ellipse cx="56" cy="92" rx="24" ry="44" fill={c.gelap} transform="rotate(-28 56 92)" />
        <ellipse cx="144" cy="92" rx="24" ry="44" fill={c.gelap} transform="rotate(28 144 92)" />
        <path d="M92 196 L90 216 H110 L108 196Z" fill="#CDEFB0" stroke="#8CC056" strokeWidth="2" />
        <path d="M100 30 C130 58 144 110 136 160 C130 190 116 202 100 206 C84 202 70 190 64 160 C56 110 70 58 100 30Z" fill={`url(#${u}b)`} />
        <path d="M100 200 L100 54" stroke={c.terang} strokeWidth="3.5" strokeLinecap="round" opacity=".5" />
        {shine(78, 70, 11, 7, -60)}
      </>
    ),
    face: { x: 100, y: 114, s: 0.92 }, arms: { y: 130, lx: 62, rx: 138 }, legs: { y: 214, gap: 16 },
  }),

  // ---------- SEMANGKA (irisan) ----------
  semangka: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        <path d="M18 62 A82 112 0 0 0 182 62Z" fill="#2E9E44" />
        <path d="M26 62 A74 102 0 0 0 174 62Z" fill="#DFF5C8" />
        <path d="M32 62 A68 94 0 0 0 168 62Z" fill={`url(#${u}b)`} />
        <rect x="14" y="52" width="172" height="16" rx="8" fill="#2E9E44" />
        <rect x="20" y="54" width="160" height="10" rx="5" fill={c.terang} opacity=".55" />
        {[[58, 92], [142, 92], [76, 128], [124, 130], [100, 150], [60, 126], [140, 120]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 6} Q${x + 5} ${y} ${x} ${y + 6} Q${x - 5} ${y} ${x} ${y - 6}Z`} fill="#2B1A12" />)}
      </>
    ),
    face: { x: 100, y: 98, s: 1 }, arms: { y: 96, lx: 24, rx: 176 }, legs: { y: 160, gap: 24 },
  }),

  // ---------- AIR (tetes air, seperti gambar referensi) ----------
  air: (c, u) => ({
    defs: <radialGradient id={`${u}b`} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#D8F3FF" /><stop offset="0.45" stopColor="#58BDF5" /><stop offset="1" stopColor="#1F7FD6" /></radialGradient>,
    body: (
      <>
        <path d="M100 26 C100 26 164 98 164 142 C164 180 136 204 100 204 C64 204 36 180 36 142 C36 98 100 26 100 26Z" fill={`url(#${u}b)`} />
        {[[78, 150, 5], [128, 166, 4], [112, 184, 3], [70, 120, 3], [134, 128, 4]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".45" />)}
        <path d="M68 100 Q74 78 92 60" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" opacity=".55" />
      </>
    ),
    face: { x: 100, y: 142, s: 1 }, arms: { y: 160, lx: 40, rx: 160 }, legs: { y: 200, gap: 22 },
  }),

  // ---------- GENERIK (makanan hasil scan AI: bola berkilau sesuai warna makanan) ----------
  generik: (c, u) => ({
    defs: sphere(u, c),
    body: (
      <>
        <ellipse cx="100" cy="126" rx="76" ry="78" fill={`url(#${u}b)`} />
        <path d="M100 50 C108 34 128 30 140 38 C128 52 112 56 100 50Z" fill="#4CC24F" stroke="#23802E" strokeWidth="2" />
        {shine(66, 84, 18, 10, -38)}
      </>
    ),
    face: { x: 100, y: 128, s: 1.05 }, arms: { y: 132, lx: 26, rx: 174 }, legs: { y: 198, gap: 24 },
  }),

  // ---------- GIZI (maskot apel) ----------
  gizi: (c, u) => ({
    defs: <radialGradient id={`${u}b`} cx="32%" cy="28%" r="85%"><stop offset="0" stopColor="#FF9AA2" /><stop offset="0.5" stopColor="#FF4D5E" /><stop offset="1" stopColor="#C21E3B" /></radialGradient>,
    body: (
      <>
        <path d="M100 66 C70 40 28 62 30 114 C32 164 66 202 100 192 C134 202 168 164 170 114 C172 62 130 40 100 66Z" fill={`url(#${u}b)`} />
        <path d="M100 66 C100 50 104 40 112 32" stroke="#6B4A1E" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M110 40 C122 18 152 16 164 28 C152 46 128 52 110 40Z" fill="#4CC24F" stroke="#23802E" strokeWidth="2" />
        <path d="M118 36 C130 30 144 28 156 30" stroke="#B8F0A0" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {shine(62, 88, 15, 9, -40)}
      </>
    ),
    face: { x: 100, y: 124, s: 1.05 }, arms: { y: 130, lx: 30, rx: 170 }, legs: { y: 192, gap: 24 },
  }),
}

export const defaultColors = { utama: '#FF4D5E', gelap: '#C21E3B', terang: '#FF9AA2' }
