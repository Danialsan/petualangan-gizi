import { AppProvider, useApp } from './context/AppContext'
import { TopBar, BottomNav } from './components/Navbar'
import Home from './pages/Home'
import DailyMenu from './pages/DailyMenu'
import FoodGallery from './pages/FoodGallery'
import FoodLearning from './pages/FoodLearning'
import Nutrition from './pages/Nutrition'
import MiniGames from './pages/MiniGames'
import Guide from './pages/Guide'
import Scan from './pages/Scan'
import { foods } from './data/foods'

function Router() {
  const { route } = useApp()
  const { page, params } = route
  // key membuat animasi transisi halaman berjalan setiap pindah halaman
  const key = page + (params.foodId || '') + (params.day || '')
  let view
  switch (page) {
    case 'menu': view = <DailyMenu />; break
    case 'galeri': view = <FoodGallery />; break
    case 'belajar': view = <FoodLearning key={key} foodId={params.foodId || foods[0].id} day={params.day} />; break
    case 'gizi': view = <Nutrition />; break
    case 'main': view = <MiniGames />; break
    case 'scan': view = <Scan />; break
    case 'panduan': view = <Guide />; break
    default: view = <Home />
  }
  return <main key={page} className="page-in relative flex-1 min-h-0 overflow-hidden">{view}</main>
}

export default function App() {
  return (
    <AppProvider>
      <div className="flex h-[100dvh] flex-col">
        <TopBar />
        <Router />
        <BottomNav />
      </div>
    </AppProvider>
  )
}
