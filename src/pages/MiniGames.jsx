import { useState } from 'react'
import { HelpCircle, Link2, Utensils, ArrowLeft } from 'lucide-react'
import SkyBackground from '../components/SkyBackground'
import FoodCharacter from '../components/FoodCharacter'
import QuizCard from '../components/QuizCard'
import MatchGame from '../components/MatchGame'
import PlateGame from '../components/PlateGame'
import { useApp } from '../context/AppContext'
import { sfx } from '../hooks/audioEngine'

const GAMES = [
  { id: 'tebak', judul: 'Tebak Makanan', ket: 'Dengarkan petunjuk, lalu pilih makanannya!', Icon: HelpCircle, char: 'wortel', dari: '#FFD8A8', ke: '#FF9F43' },
  { id: 'pasang', judul: 'Pasangkan Manfaat', ket: 'Pasangkan makanan dengan manfaatnya.', Icon: Link2, char: 'susu', dari: '#CFE8FF', ke: '#6CC7F2' },
  { id: 'piring', judul: 'Susun Piring Bergizi', ket: 'Pilih makanan agar piringmu seimbang.', Icon: Utensils, char: 'nasi', dari: '#C9F2B4', ke: '#7AD36A' },
]

export default function MiniGames() {
  const [game, setGame] = useState(null)
  const { progress } = useApp()
  const back = () => { sfx.click(); setGame(null) }

  return (
    <div className="relative h-full overflow-y-auto">
      <SkyBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-4">
        {!game ? (
          <>
            <h1 className="mb-1 text-center text-3xl md:text-5xl font-bold text-tinta drop-shadow-[0_3px_0_#fff]">Ayo Bermain!</h1>
            <p className="mb-5 text-center text-lg md:text-xl text-tinta/80">Pilih permainan, kumpulkan bintang!</p>
            <div className="grid gap-5 md:grid-cols-3 pb-6">
              {GAMES.map((g) => (
                <button key={g.id} onClick={() => { sfx.click(); setGame(g.id) }} className="group flex flex-col items-center rounded-[2rem] border-4 border-white p-4 text-center shadow-[0_10px_0_rgba(37,64,92,0.15)] transition hover:-translate-y-1 active:translate-y-1" style={{ background: `linear-gradient(160deg, ${g.dari}, ${g.ke})` }}>
                  <FoodCharacter id={g.char} size={120} still />
                  <span className="mt-1 flex items-center gap-2 text-2xl md:text-3xl font-bold text-tinta"><g.Icon /> {g.judul}</span>
                  <span className="text-lg font-semibold text-tinta/80">{g.ket}</span>
                  <span className="mt-2 rounded-full bg-white/80 px-4 py-1 font-bold">Skor terbaik: {progress.games[g.id] || 0} ★</span>
                  <span className="btn-mid mt-3 bg-gradient-to-b from-[#FF7A8A] to-[#E8384F] text-xl">MAIN</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <button onClick={back} className="btn-mid mb-3 bg-gradient-to-b from-[#8FA3B8] to-[#64788F]"><ArrowLeft size={22} /> Pilih Permainan Lain</button>
            {game === 'tebak' && <QuizCard onExit={back} />}
            {game === 'pasang' && <MatchGame onExit={back} />}
            {game === 'piring' && <PlateGame onExit={back} />}
          </>
        )}
      </div>
    </div>
  )
}
