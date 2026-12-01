import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { MobileBar } from './components/MobileBar'
import { Home } from './pages/Home'
import { Services } from './pages/Services'
import { ServicePage } from './pages/ServicePage'
import { Projects } from './pages/Projects'
import { About } from './pages/About'
import { Quote } from './pages/Quote'
import { Privacy } from './pages/Privacy'
import { NotFound } from './pages/NotFound'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <a href="#contenuto" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cotto focus:px-5 focus:py-3 focus:text-white">
        Vai al contenuto
      </a>
      <ScrollManager />
      <Navbar />
      <main id="contenuto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servizi" element={<Services />} />
          <Route path="/servizi/:slug" element={<ServicePage />} />
          <Route path="/lavori" element={<Projects />} />
          <Route path="/chi-siamo" element={<About />} />
          <Route path="/preventivo" element={<Quote />} />
          <Route path="/contatti" element={<Quote />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
