import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { foods, getFood } from '../data/foods'
import { nutrients } from '../data/nutrients'
import { sfx, music, unlockAudio } from '../hooks/audioEngine'

const AppCtx = createContext(null)
export const useApp = () => useContext(AppCtx)

const KEY = 'petualangan-gizi-v1'
const emptyProgress = { foods: [], nutrients: [], days: [], stars: 0, games: { tebak: 0, pasang: 0, piring: 0 } }
export const TOTAL_ITEMS = foods.length + nutrients.length + 3

// localStorage bisa gagal (mode privat) — selalu dibungkus try/catch
const load = () => {
  try { return { ...emptyProgress, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return emptyProgress }
}
const loadPref = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v === '1' } catch { return d } }
const savePref = (k, v) => { try { localStorage.setItem(k, v ? '1' : '0') } catch { /* abaikan */ } }

// Route <-> hash URL, mis. #/belajar/wortel/selasa — agar tautan & refresh berfungsi
const PAGES = ['home', 'menu', 'galeri', 'belajar', 'gizi', 'main', 'panduan', 'scan']
const fromHash = () => {
  const [page = 'home', foodId, day] = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (!PAGES.includes(page)) return { page: 'home', params: {} }
  const params = {}
  if (page === 'belajar' && getFood(foodId)) { params.foodId = foodId; if (day) params.day = day }
  return { page: page === 'belajar' && !params.foodId ? 'galeri' : page, params }
}
const toHash = ({ page, params = {} }) =>
  '#/' + [page, params.foodId, params.day].filter(Boolean).join('/')

export function AppProvider({ children }) {
  const [route, setRoute] = useState(fromHash)
  const [progress, setProgress] = useState(load)
  const [musicOn, setMusicOn] = useState(() => loadPref('pg-music', true))
  const [sfxOn, setSfxOn] = useState(() => loadPref('pg-sfx', true))

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(progress)) } catch { /* abaikan */ } }, [progress])

  // navigasi dengan dukungan tombol "kembali" browser
  useEffect(() => {
    const onPop = () => setRoute(fromHash())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const navigate = useCallback((page, params = {}) => {
    const r = { page, params }
    window.history.pushState(null, '', toHash(r))
    setRoute(r)
    sfx.whoosh()
  }, [])

  // audio
  useEffect(() => { sfx.enable(sfxOn); savePref('pg-sfx', sfxOn) }, [sfxOn])
  useEffect(() => {
    savePref('pg-music', musicOn)
    if (!musicOn) music.stop()
  }, [musicOn])
  // browser hanya mengizinkan audio setelah sentuhan pertama
  useEffect(() => {
    const first = () => {
      unlockAudio()
      if (loadPref('pg-music', true)) music.start()
      window.removeEventListener('pointerdown', first)
    }
    window.addEventListener('pointerdown', first)
    return () => window.removeEventListener('pointerdown', first)
  }, [])
  const toggleMusic = useCallback(() => { setMusicOn((v) => { const n = !v; if (n) music.start(); return n }) }, [])
  const toggleSfx = useCallback(() => setSfxOn((v) => !v), [])

  const addUnique = (key) => (id) => setProgress((p) => (p[key].includes(id) ? p : { ...p, [key]: [...p[key], id] }))
  const markFood = useMemo(() => { const add = addUnique('foods'); return (id) => { if (foods.some((f) => f.id === id)) add(id) } }, [])
  const markNutrient = useMemo(() => addUnique('nutrients'), [])
  const markDay = useMemo(() => addUnique('days'), [])
  const addStars = useCallback((n) => setProgress((p) => ({ ...p, stars: p.stars + n })), [])
  const setGameBest = useCallback((g, n) => setProgress((p) => ({ ...p, games: { ...p.games, [g]: Math.max(p.games[g] || 0, n) } })), [])
  const resetProgress = useCallback(() => setProgress(emptyProgress), [])

  const done = progress.foods.length + progress.nutrients.length + Object.values(progress.games).filter((v) => v > 0).length
  const percent = Math.min(100, Math.round((done / TOTAL_ITEMS) * 100))

  const value = { route, navigate, progress, percent, markFood, markNutrient, markDay, addStars, setGameBest, resetProgress, musicOn, sfxOn, toggleMusic, toggleSfx }
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}
