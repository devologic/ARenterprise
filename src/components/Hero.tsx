import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useLang()
  const titleText = t.hero.title
  const letters = titleText.split('')

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.content}>
        <h1 className={styles.title} aria-label={titleText}>
          {letters.map((letter, i) => (
            <span
              key={i}
              className={styles.titleLetter}
              style={{ '--i': i } as React.CSSProperties}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </h1>
        <p className={styles.subtitle}>{t.hero.subtitle}</p>
        <Link to="/#contact" className={styles.cta}>
          {t.hero.cta}
          <ArrowRight size={20} aria-hidden />
        </Link>
      </div>
      <div className={styles.bg} aria-hidden />
    </section>
  )
}
