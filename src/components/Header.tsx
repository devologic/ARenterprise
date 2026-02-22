import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Globe } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Header.module.css'

export function Header() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navLinks = [
    { to: '/', hash: '', label: t.nav.home },
    { to: '/', hash: '#about', label: t.nav.about },
    { to: '/', hash: '#services', label: t.nav.services },
    { to: '/', hash: '#markets', label: t.nav.markets },
    { to: '/', hash: '#gallery', label: t.nav.gallery },
    { to: '/', hash: '#contact', label: t.nav.contact },
  ]

  const handleNavClick = (hash: string) => (e: React.MouseEvent) => {
    setOpen(false)
    if (location.pathname === '/' && hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        navigate('/' + hash, { replace: true })
      }
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.wrap}>
        <Link to="/" className={styles.logo} onClick={() => setOpen(false)}>
          ARENTERPRISES
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {navLinks.map(({ to, hash, label }) => (
            <Link
              key={to + hash}
              to={to + hash}
              className={styles.navLink}
              onClick={handleNavClick(hash)}
            >
              {label}
            </Link>
          ))}
          <div className={styles.langSwitch}>
            <Globe size={18} aria-hidden />
            <button
              type="button"
              className={lang === 'es' ? styles.langActive : ''}
              onClick={() => setLang('es')}
              aria-label="Español"
            >
              ES
            </button>
            <span className={styles.langSep}>|</span>
            <button
              type="button"
              className={lang === 'en' ? styles.langActive : ''}
              onClick={() => setLang('en')}
              aria-label="English"
            >
              EN
            </button>
            <span className={styles.langSep}>|</span>
            <button
              type="button"
              className={lang === 'ka' ? styles.langActive : ''}
              onClick={() => setLang('ka')}
              aria-label="ქართული"
            >
              KA
            </button>
          </div>
        </nav>

        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
