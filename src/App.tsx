import Footer from './components/Footer'
import Tools from './pages/Tools'
import Organizers from './pages/Organizers'
import Donate from './pages/Donate'
import Records from './pages/Records'
import Upcoming from './pages/Upcoming'
import Past from './pages/Past'
import Tips from './pages/Tips'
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
        <Route path="/processes-and-tools" element={<Tools />} />
        <Route path="/newcompetitionprocess" element={<Organizers />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/midwest-records" element={<Records />} />
        <Route path="/upcoming-competitions" element={<Upcoming />} />
        <Route path="/past-competitions" element={<Past />} />
        <Route path="/tools-and-tips" element={<Tips />} />
        <Route path="/faqs" element={<FAQ />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/organizers" element={<Organizers />} />
        <Route path="/*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
