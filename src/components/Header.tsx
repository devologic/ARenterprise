import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Globe } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Header.module.css'

export function Header() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/#about', label: t.nav.about },
    { to: '/#services', label: t.nav.services },
    { to: '/#markets', label: t.nav.markets },
    { to: '/#gallery', label: t.nav.gallery },
    { to: '/#contact', label: t.nav.contact },
  ]

  return (
    <header className={styles.header}>
      <div className={styles.wrap}>
        <Link to="/" className={styles.logo} onClick={() => setOpen(false)}>
          ARENTERPRISES
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={styles.navLink}
              onClick={() => setOpen(false)}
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
