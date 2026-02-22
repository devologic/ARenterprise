import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { LangProvider } from './context/LangContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Terms } from './pages/Terms'
import { Privacy } from './pages/Privacy'

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (pathname !== '/' || !hash) return
    const id = hash.slice(1)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [pathname, hash])
  return null
}

export function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <ScrollToHash />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/terminos-y-condiciones" element={<Terms />} />
          <Route path="/politica-de-privacidad" element={<Privacy />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </LangProvider>
  )
}
