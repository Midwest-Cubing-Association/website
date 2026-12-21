import SiteHeader from './components/SiteHeader'
import { useEffect } from 'react'
import { useLocation, Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Competitions from './pages/Competitions'
import Delegates from './pages/Delegates'
import News from './pages/News'
import Store from './pages/Store'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'

function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className={pathname === '/' ? 'home' : 'subpage'}>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route path="/delegates" element={<Delegates />} />
        <Route path="/news" element={<News />} />
        <Route path="/store" element={<Store />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </div>
  )
}

export default App
