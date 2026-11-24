// Badan karakter makanan (SVG dengan gradasi radial, highlight & bayangan
// agar tampak 3D). Semua digambar prosedural — tidak ada aset eksternal.
// Koordinat: viewBox 0 0 200 260. Badan menempati sekitar y 40–195.

const RG = ({ id, s, cx = 0.35, cy = 0.28, r = 0.85 }) => (
  <radialGradient id={id} cx={cx} cy={cy} r={r}>
    {s.map((c, i) => (
      <stop key={i} offset={i / (s.length - 1)} stopColor={c} />
    ))}
  </radialGradient>
)
const LG = ({ id, s, x1 = 0, y1 = 0, x2 = 1, y2 = 1 }) => (
  <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
    {s.map((c, i) => (
      <stop key={i} offset={i / (s.length - 1)} stopColor={c} />
    ))}
  </linearGradient>
)
const Shine = ({ x, y, rx, ry, rot = -30, o = 0.55 }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity={o} transform={`rotate(${rot} ${x} ${y})`} />
)
const f = (u, k) => `url(#${u}${k})`

/* ------------------------------ NASI ------------------------------ */
const RICE = 'M100 44 C130 44 160 128 158 168 C156 190 140 194 100 194 C60 194 44 190 42 168 C40 128 70 44 100 44Z'
function Nasi({ u }) {
  const grains = [
    [78, 78, -30],
    [118, 70, 25],
    [92, 56, 70],
    [60, 118, 10],
    [140, 112, -50],
    [72, 146, -20],
    [130, 144, 35],
    [110, 52, -10],
  ]
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#ffffff', '#f7f0e0', '#d4c5a0']} />
        <LG id={u + 'n'} s={['#46664f', '#1b2c22']} x1={0} y1={0} x2={0} y2={1} />
        <clipPath id={u + 'c'}>
          <path d={RICE} />
        </clipPath>
      </defs>
      <path d={RICE} fill={f(u, 'a')} stroke="#c9b98f" strokeWidth="2.5" strokeLinejoin="round" />
      {grains.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="7" ry="3.4" transform={`rotate(${r} ${x} ${y})`} fill="#fff" stroke="#d9cdb0" strokeWidth="1" />
      ))}
      <g clipPath={`url(#${u}c)`}>
        <rect x="30" y="160" width="140" height="44" fill={f(u, 'n')} />
        <rect x="30" y="160" width="140" height="5" fill="#fff" opacity=".18" />
      </g>
      <path d={RICE} fill="none" stroke="#b8a77c" strokeWidth="2" opacity=".6" />
      <Shine x={76} y={80} rx={16} ry={8} rot={-45} />
    </g>
  )
}

/* ------------------------------ TELUR ----------------------------- */
function Telur({ u }) {
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#fffef9', '#f7ecd4', '#d6c096']} />
        <RG id={u + 'y'} s={['#fff0a0', '#ffc933', '#ec9a0a']} cx={0.4} cy={0.3} />
      </defs>
      <path d="M60 68 C44 114 46 188 100 193 C154 188 156 114 140 68Z" fill={f(u, 'a')} stroke="#c9b283" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="100" cy="68" rx="40" ry="14" fill="#fffaf0" stroke="#d6c096" strokeWidth="2" />
      <ellipse cx="100" cy="66" rx="28" ry="14" fill={f(u, 'y')} />
      <Shine x={91} y={61} rx={9} ry={3.5} rot={-20} o={0.8} />
      <Shine x={68} y={124} rx={8} ry={26} rot={12} o={0.45} />
    </g>
  )
}

/* ------------------------------ IKAN ------------------------------ */
function Ikan({ u }) {
  const scales = [
    [74, 88],
    [96, 84],
    [118, 88],
    [140, 96],
    [64, 108],
  ]
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#f2fcff', '#8fd4f6', '#3d97d3']} />
        <LG id={u + 'f'} s={['#ffc766', '#f97316']} x1={0} y1={0} x2={1} y2={1} />
      </defs>
      <path d="M142 148 C162 140 176 122 194 114 C188 142 188 172 196 198 C174 190 156 178 142 168Z" fill={f(u, 'f')} stroke="#c2570f" strokeWidth="2" strokeLinejoin="round" />
      <path d="M70 72 C82 32 118 32 130 72Z" fill={f(u, 'f')} stroke="#c2570f" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="100" cy="122" rx="60" ry="70" fill={f(u, 'a')} stroke="#2d7fb5" strokeWidth="2.5" />
      <ellipse cx="100" cy="162" rx="40" ry="26" fill="#fff" opacity=".4" />
      {scales.map(([x, y], i) => (
        <path key={i} d={`M${x - 8} ${y} q8 9 16 0`} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".65" />
      ))}
      <path d="M54 104 Q48 124 55 146" fill="none" stroke="#3b87b8" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
      <Shine x={72} y={84} rx={14} ry={7} rot={-45} />
    </g>
  )
}

/* ------------------------------ AYAM ------------------------------ */
function Ayam({ u }) {
  const bumps = [
    [56, 96, 6],
    [64, 66, 5],
    [96, 50, 5],
    [140, 70, 6],
    [158, 108, 5],
    [150, 148, 6],
    [118, 178, 5],
    [76, 178, 6],
    [50, 140, 5],
  ]
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#ffd58a', '#e8922f', '#a8530f']} />
        <LG id={u + 'b'} s={['#ffffff', '#efe5c8']} />
      </defs>
      <g transform="rotate(38 118 56)">
        <rect x="111" y="4" width="14" height="58" rx="7" fill={f(u, 'b')} stroke="#d8cba6" strokeWidth="1.5" />
        <circle cx="108" cy="10" r="9.5" fill="#fffdf4" stroke="#d8cba6" strokeWidth="1.5" />
        <circle cx="128" cy="10" r="9.5" fill="#fffdf4" stroke="#d8cba6" strokeWidth="1.5" />
      </g>
      <path
        d="M44 120 C38 70 84 40 118 52 C156 64 168 112 146 154 C130 184 80 192 58 168 C48 156 46 140 44 120Z"
        fill={f(u, 'a')}
        stroke="#8f4509"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {bumps.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#c46a14" opacity=".35" />
      ))}
      <Shine x={72} y={78} rx={20} ry={9} rot={-40} o={0.5} />
    </g>
  )
}

/* ----------------------------- WORTEL ----------------------------- */
function Wortel({ u }) {
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#ffc07a', '#ff8a24', '#d1560a']} cx={0.32} cy={0.25} />
        <LG id={u + 'l'} s={['#9be36d', '#3f9d3a']} x1={0} y1={0} x2={0} y2={1} />
      </defs>
      {[-30, 0, 30].map((a) => (
        <ellipse key={a} cx="100" cy="30" rx="10" ry="27" transform={`rotate(${a} 100 58)`} fill={f(u, 'l')} stroke="#2a7a2e" strokeWidth="2" />
      ))}
      <path
        d="M56 72 C56 52 144 52 144 72 C147 118 131 174 109 190 C103 195 97 195 91 190 C69 174 53 118 56 72Z"
        fill={f(u, 'a')}
        stroke="#b84a08"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {[
        [64, 84, 20],
        [118, 90, 20],
        [66, 150, 18],
        [112, 160, 16],
      ].map(([x, y, w], i) => (
        <path key={i} d={`M${x} ${y} q${w / 2} 5 ${w} 0`} fill="none" stroke="#c2560a" strokeWidth="2.5" strokeLinecap="round" opacity=".55" />
      ))}
      <Shine x={76} y={90} rx={8} ry={24} rot={14} />
    </g>
  )
}

/* ------------------------------ BAYAM ----------------------------- */
function Bayam({ u }) {
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#97e07f', '#41a845', '#1c6b2b']} />
      </defs>
      <path
        d="M100 40 C146 56 166 112 142 164 C130 188 114 192 100 196 C86 192 70 188 58 164 C34 112 54 56 100 40Z"
        fill={f(u, 'a')}
        stroke="#1a5e26"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M100 58 C100 120 100 160 100 192" fill="none" stroke="#c6f2b0" strokeWidth="3" strokeLinecap="round" opacity=".55" />
      {[
        'M100 80 C84 78 72 70 64 62',
        'M100 80 C116 78 128 70 136 62',
        'M100 160 C84 156 70 148 62 140',
        'M100 160 C116 156 130 148 138 140',
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#c6f2b0" strokeWidth="2.2" strokeLinecap="round" opacity=".45" />
      ))}
      <Shine x={72} y={84} rx={9} ry={26} rot={22} o={0.4} />
    </g>
  )
}

/* ----------------------------- BROKOLI ---------------------------- */
function Brokoli({ u }) {
  const flo = [
    [78, 56, 26],
    [122, 56, 26],
    [100, 66, 34],
    [60, 94, 30],
    [140, 94, 30],
    [100, 104, 32],
  ]
  const dots = [
    [78, 50],
    [124, 52],
    [100, 56],
    [56, 90],
    [146, 92],
    [100, 98],
    [84, 78],
    [116, 80],
  ]
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#a4e07e', '#47a53f', '#1f6b2a']} />
        <LG id={u + 's'} s={['#e2f2b8', '#a3cf6a', '#6c9c38']} />
      </defs>
      <path d="M72 112 C74 150 64 184 76 194 L124 194 C136 184 126 150 128 112Z" fill={f(u, 's')} stroke="#5d8a2d" strokeWidth="2.5" strokeLinejoin="round" />
      {flo.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={f(u, 'a')} stroke="#1f6b2a" strokeWidth="2" />
      ))}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#d6f7b6" opacity=".45" />
      ))}
      <Shine x={78} y={50} rx={12} ry={6} rot={-30} />
    </g>
  )
}

/* ------------------------------ PISANG ---------------------------- */
function Pisang({ u }) {
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#fff4a8', '#ffd93b', '#dca20f']} cx={0.3} cy={0.3} />
      </defs>
      <path d="M92 58 L116 56 L114 40 Q104 33 94 40Z" fill="#7a5c2e" stroke="#5a4220" strokeWidth="2" strokeLinejoin="round" />
      <path
        d="M80 58 C60 92 58 152 88 188 C108 202 140 184 144 150 C148 112 126 82 116 56 Z"
        fill={f(u, 'a')}
        stroke="#b8860b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M92 66 C80 102 82 150 100 184" fill="none" stroke="#d49a0a" strokeWidth="2.5" strokeLinecap="round" opacity=".5" />
      <path d="M112 66 C122 98 124 140 126 172" fill="none" stroke="#d49a0a" strokeWidth="2.5" strokeLinecap="round" opacity=".4" />
      {[
        [124, 96],
        [70, 150],
        [130, 168],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.8" fill="#8a5a14" opacity=".5" />
      ))}
      <Shine x={78} y={96} rx={7} ry={26} rot={10} o={0.6} />
    </g>
  )
}

/* ------------------------------ JERUK ----------------------------- */
function Jeruk({ u }) {
  const dimples = [
    [58, 110],
    [150, 130],
    [74, 168],
    [128, 176],
    [100, 76],
    [140, 86],
    [62, 140],
    [112, 186],
  ]
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#ffd88a', '#ff9f2e', '#d4650a']} cx={0.33} cy={0.27} />
        <LG id={u + 'l'} s={['#a5e66f', '#3f9d3a']} />
      </defs>
      <circle cx="100" cy="126" r="64" fill={f(u, 'a')} stroke="#bd5a08" strokeWidth="2.5" />
      {dimples.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.8" fill="#b95408" opacity=".4" />
      ))}
      <path d="M100 64 C100 56 102 52 104 48" fill="none" stroke="#6b4a22" strokeWidth="5" strokeLinecap="round" />
      <path d="M104 60 C114 36 144 36 152 48 C142 68 116 70 104 60Z" fill={f(u, 'l')} stroke="#2a7a2e" strokeWidth="2" strokeLinejoin="round" />
      <path d="M110 58 C122 52 134 50 146 48" fill="none" stroke="#d3f7b0" strokeWidth="2" opacity=".6" />
      <Shine x={68} y={92} rx={16} ry={9} rot={-45} />
    </g>
  )
}

/* ------------------------------ SUSU ------------------------------ */
function Susu({ u }) {
  return (
    <g>
      <defs>
        <LG id={u + 'a'} s={['#ffffff', '#eaf5ff', '#cfe4f7']} x1={0} y1={0} x2={1} y2={1} />
        <LG id={u + 's'} s={['#bcd8f0', '#8fb8dc']} x1={0} y1={0} x2={0} y2={1} />
        <LG id={u + 'b'} s={['#6cbcff', '#2b8de8']} x1={0} y1={0} x2={0} y2={1} />
        <clipPath id={u + 'c'}>
          <rect x="56" y="84" width="84" height="108" rx="6" />
        </clipPath>
      </defs>
      <polygon points="138,84 158,70 158,178 138,192" fill={f(u, 's')} stroke="#7aa5ce" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="56,84 138,84 158,70 76,70" fill="#f6fbff" stroke="#9cc2e4" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="92,80 124,80 132,74 100,74" fill="#2b8de8" stroke="#1f6fc0" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="56" y="84" width="84" height="108" rx="6" fill={f(u, 'a')} stroke="#9cc2e4" strokeWidth="2.5" />
      <g clipPath={`url(#${u}c)`}>
        <rect x="56" y="162" width="84" height="32" fill={f(u, 'b')} />
        <rect x="56" y="162" width="84" height="4" fill="#fff" opacity=".35" />
      </g>
      <text x="98" y="184" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" style={{ fontFamily: 'inherit' }}>
        SUSU
      </text>
      <Shine x={68} y={112} rx={4} ry={22} rot={0} o={0.7} />
    </g>
  )
}

/* ------------------------------ TEMPE ----------------------------- */
function Tempe({ u }) {
  const beans = []
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) beans.push([66 + c * 15 + (r % 2) * 7, 94 + r * 15])
  const top = []
  for (let c = 0; c < 6; c++) top.push([82 + c * 13, 77])
  return (
    <g>
      <defs>
        <LG id={u + 'a'} s={['#e3c387', '#c39655', '#966a34']} />
        <LG id={u + 's'} s={['#a47a42', '#6f4c22']} x1={0} y1={0} x2={0} y2={1} />
        <LG id={u + 'g'} s={['#7ccb62', '#3f8f3c']} x1={0} y1={0} x2={0} y2={1} />
        <clipPath id={u + 'c'}>
          <rect x="56" y="84" width="84" height="108" rx="6" />
        </clipPath>
      </defs>
      <polygon points="138,84 158,70 158,178 138,192" fill={f(u, 's')} stroke="#5f4119" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="56,84 138,84 158,70 76,70" fill="#ecd6a2" stroke="#9a7338" strokeWidth="2" strokeLinejoin="round" />
      {top.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="3.4" ry="1.8" fill="#fff3d0" stroke="#a37d3d" strokeWidth=".8" />
      ))}
      <rect x="56" y="84" width="84" height="108" rx="6" fill={f(u, 'a')} stroke="#7b5426" strokeWidth="2.5" />
      <g clipPath={`url(#${u}c)`}>
        {beans.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4.6" fill="#f2e3bb" stroke="#9a7338" strokeWidth="1" opacity=".85" />
        ))}
        <rect x="56" y="168" width="84" height="26" fill={f(u, 'g')} />
        <path d="M56 176 q21 -8 42 0 t42 0" fill="none" stroke="#bff0a8" strokeWidth="2" opacity=".6" />
        <path d="M56 186 q21 -8 42 0 t42 0" fill="none" stroke="#bff0a8" strokeWidth="2" opacity=".5" />
      </g>
      <Shine x={66} y={100} rx={3.5} ry={14} rot={0} o={0.4} />
    </g>
  )
}

/* ------------------------------ TAHU ------------------------------ */
function Tahu({ u }) {
  const pores = [
    [68, 104],
    [118, 98],
    [82, 150],
    [124, 156],
    [100, 178],
    [66, 176],
    [130, 120],
    [104, 92],
  ]
  return (
    <g>
      <defs>
        <LG id={u + 'a'} s={['#fff6c4', '#ffe38a', '#f0bc42']} />
        <LG id={u + 's'} s={['#f2c653', '#d29a1c']} x1={0} y1={0} x2={0} y2={1} />
      </defs>
      <polygon points="138,86 158,72 158,178 138,192" fill={f(u, 's')} stroke="#b9861a" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="58,86 138,86 158,72 78,72" fill="#fffbe0" stroke="#dcb04a" strokeWidth="2" strokeLinejoin="round" />
      <rect x="56" y="84" width="84" height="108" rx="12" fill={f(u, 'a')} stroke="#d4a02e" strokeWidth="2.5" />
      {pores.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.2" fill="#d9a62f" opacity=".45" />
      ))}
      <Shine x={68} y={108} rx={4} ry={20} rot={0} o={0.7} />
    </g>
  )
}

/* ------------------------------ PEPAYA ---------------------------- */
function Pepaya({ u }) {
  const seeds = [
    [90, 78],
    [104, 72],
    [114, 82],
    [96, 90],
    [108, 94],
    [86, 94],
    [118, 94],
  ]
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#ffe18a', '#fbb040', '#e07e14']} />
        <RG id={u + 'f'} s={['#ffb066', '#ff7f33', '#e2561a']} cx={0.4} cy={0.3} />
      </defs>
      <ellipse cx="100" cy="124" rx="56" ry="72" fill={f(u, 'a')} stroke="#c9660e" strokeWidth="2.5" />
      <ellipse cx="100" cy="126" rx="46" ry="62" fill={f(u, 'f')} />
      <ellipse cx="102" cy="86" rx="24" ry="22" fill="#e8651e" opacity=".85" />
      {seeds.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="5" ry="6" fill="#1d1a18" />
          <circle cx={x - 1.5} cy={y - 2} r="1.4" fill="#fff" opacity=".7" />
        </g>
      ))}
      <Shine x={68} y={110} rx={7} ry={26} rot={12} o={0.45} />
    </g>
  )
}

/* ----------------------------- SEMANGKA --------------------------- */
function Semangka({ u }) {
  const seeds = [
    [74, 104],
    [100, 98],
    [126, 104],
    [88, 160],
    [114, 158],
  ]
  return (
    <g>
      <defs>
        <RG id={u + 'g'} s={['#7fd070', '#2f9a3f', '#17692b']} cx={0.4} cy={0.2} r={1} />
        <RG id={u + 'r'} s={['#ff9a9a', '#ff4d5e', '#d91e3a']} cx={0.4} cy={0.15} r={1} />
      </defs>
      <path d="M36 86 L164 86 A64 104 0 0 1 36 86Z" fill={f(u, 'g')} stroke="#14582a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M44 86 L156 86 A56 94 0 0 1 44 86Z" fill="#eaf8d6" />
      <path d="M50 86 L150 86 A50 86 0 0 1 50 86Z" fill={f(u, 'r')} />
      <path d="M52 90 L148 90" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".35" />
      {seeds.map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="4.2" ry="6" fill="#1d1a18" />
          <circle cx={x - 1.2} cy={y - 2} r="1.2" fill="#fff" opacity=".6" />
        </g>
      ))}
      {[
        'M58 108 C56 130 62 150 76 168',
        'M142 108 C144 130 138 150 124 168',
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#14582a" strokeWidth="3" strokeLinecap="round" opacity=".3" transform="translate(-6 0)" />
      ))}
    </g>
  )
}

/* ----------------------------- KANGKUNG --------------------------- */
const LEAF = 'M0 -62 C36 -40 46 20 0 66 C-46 20 -36 -40 0 -62Z'
function Kangkung({ u }) {
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#c0f08e', '#5cb54c', '#2c7a34']} />
        <LG id={u + 's'} s={['#d8f3a8', '#9acc62']} x1={0} y1={0} x2={0} y2={1} />
      </defs>
      <path d="M92 150 L90 196 M100 150 L100 198 M108 150 L110 196" stroke={f(u, 's')} strokeWidth="9" strokeLinecap="round" fill="none" />
      <g transform="translate(68 112) rotate(-32) scale(.82)">
        <path d={LEAF} fill={f(u, 'a')} stroke="#1f6b2a" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <g transform="translate(132 112) rotate(32) scale(.82)">
        <path d={LEAF} fill={f(u, 'a')} stroke="#1f6b2a" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <g transform="translate(100 112)">
        <path d={LEAF} fill={f(u, 'a')} stroke="#1f6b2a" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 -50 L0 60" stroke="#d6f7b6" strokeWidth="2.5" strokeLinecap="round" opacity=".45" />
      </g>
      <Shine x={80} y={86} rx={6} ry={22} rot={14} o={0.4} />
    </g>
  )
}

/* ------------------------------ APEL (Gizi) ----------------------- */
function Apel({ u }) {
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#ff9a9a', '#ee2f3d', '#a50f26']} cx={0.33} cy={0.3} />
        <LG id={u + 'l'} s={['#a5e66f', '#3f9d3a']} />
      </defs>
      <path d="M100 66 C102 56 104 50 108 44" fill="none" stroke="#6b4a22" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M100 64 C78 46 40 58 42 112 C44 162 70 198 100 190 C130 198 156 162 158 112 C160 58 122 46 100 64Z"
        fill={f(u, 'a')}
        stroke="#8f0f22"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M108 54 C118 30 148 28 158 42 C148 64 122 66 108 54Z" fill={f(u, 'l')} stroke="#2a7a2e" strokeWidth="2" strokeLinejoin="round" />
      <path d="M114 52 C128 46 142 44 154 42" fill="none" stroke="#d3f7b0" strokeWidth="2" opacity=".6" />
      <Shine x={68} y={92} rx={14} ry={20} rot={-30} o={0.55} />
      <polygon points="52,60 56,70 67,71 59,78 61,89 52,83 43,89 45,78 37,71 48,70" fill="#FFD43B" stroke="#E8A400" strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  )
}

/* ------------------------------ AIR ------------------------------- */
function Air({ u }) {
  return (
    <g>
      <defs>
        <RG id={u + 'a'} s={['#d4f7ff', '#4cc6f2', '#1b86d0']} cx={0.35} cy={0.35} r={0.9} />
      </defs>
      <path
        d="M100 36 C100 36 52 98 52 140 C52 172 74 192 100 192 C126 192 148 172 148 140 C148 98 100 36 100 36Z"
        fill={f(u, 'a')}
        stroke="#1673b8"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {[
        [74, 156, 5],
        [128, 168, 4],
        [120, 110, 3.5],
        [82, 118, 3],
        [112, 182, 3],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".5" />
      ))}
      <Shine x={76} y={110} rx={7} ry={22} rot={14} o={0.7} />
    </g>
  )
}

/**
 * Spesifikasi tiap karakter:
 *  face : posisi (x,y) & skala wajah
 *  arm  : tinggi bahu (y) & jarak bahu dari tengah (dx)
 *  leg  : jarak kaki dari tengah
 *  limb : warna tangan/kaki   shoe : warna sepatu
 */
export const CHAR_SPECS = {
  nasi: { Body: Nasi, face: { y: 112, s: 0.95 }, arm: { y: 128, dx: 56 }, leg: { dx: 20 }, limb: '#f1e6cc', shoe: '#cbb88a' },
  telur: { Body: Telur, face: { y: 134, s: 0.95 }, arm: { y: 132, dx: 52 }, leg: { dx: 18 }, limb: '#f6ecd2', shoe: '#d4b97c' },
  ikan: { Body: Ikan, face: { y: 122, s: 0.95 }, arm: { y: 130, dx: 58 }, leg: { dx: 18 }, limb: '#8fd4f6', shoe: '#2f86c0' },
  ayam: { Body: Ayam, face: { x: 102, y: 124, s: 0.95 }, arm: { y: 132, dx: 56 }, leg: { dx: 20 }, limb: '#e9a24a', shoe: '#a85a14' },
  wortel: { Body: Wortel, face: { y: 106, s: 0.85 }, arm: { y: 118, dx: 46 }, leg: { dx: 14 }, limb: '#ff9a3c', shoe: '#c2560a' },
  bayam: { Body: Bayam, face: { y: 122, s: 0.9 }, arm: { y: 130, dx: 50 }, leg: { dx: 16 }, limb: '#58b45a', shoe: '#2a7a2e' },
  brokoli: { Body: Brokoli, face: { y: 124, s: 0.8 }, arm: { y: 128, dx: 52 }, leg: { dx: 16 }, limb: '#a6d57c', shoe: '#4f8a2a' },
  pisang: { Body: Pisang, face: { x: 102, y: 124, s: 0.85 }, arm: { y: 130, dx: 48 }, leg: { dx: 16 }, limb: '#ffd93b', shoe: '#b8860b' },
  jeruk: { Body: Jeruk, face: { y: 130, s: 1 }, arm: { y: 134, dx: 60 }, leg: { dx: 20 }, limb: '#ff9f2e', shoe: '#c25a0a' },
  susu: { Body: Susu, face: { x: 98, y: 124, s: 0.9 }, arm: { y: 130, dx: 50 }, leg: { dx: 18 }, limb: '#eaf5ff', shoe: '#4aa8ff' },
  tempe: { Body: Tempe, face: { x: 98, y: 126, s: 0.9 }, arm: { y: 132, dx: 52 }, leg: { dx: 18 }, limb: '#c79a5a', shoe: '#7a5428' },
  tahu: { Body: Tahu, face: { x: 98, y: 134, s: 0.9 }, arm: { y: 134, dx: 52 }, leg: { dx: 18 }, limb: '#ffe58a', shoe: '#d8a42a' },
  pepaya: { Body: Pepaya, face: { y: 144, s: 0.85 }, arm: { y: 132, dx: 56 }, leg: { dx: 20 }, limb: '#ffb347', shoe: '#d86a12' },
  semangka: { Body: Semangka, face: { y: 134, s: 0.9 }, arm: { y: 118, dx: 62 }, leg: { dx: 22 }, limb: '#6fc36a', shoe: '#2e7d32' },
  kangkung: { Body: Kangkung, face: { y: 114, s: 0.8 }, arm: { y: 124, dx: 50 }, leg: { dx: 14 }, limb: '#8bd06a', shoe: '#2f7d32' },
  apel: { Body: Apel, face: { y: 128, s: 1 }, arm: { y: 134, dx: 58 }, leg: { dx: 20 }, limb: '#f25563', shoe: '#b3182b' },
  air: { Body: Air, face: { y: 142, s: 0.85 }, arm: { y: 142, dx: 44 }, leg: { dx: 16 }, limb: '#6fd0f5', shoe: '#1d7fcb' },
}
