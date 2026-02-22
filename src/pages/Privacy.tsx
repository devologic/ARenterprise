import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Legal.module.css'

const LAST_UPDATE = 'Febrero 2025 / February 2025'

export function Privacy() {
  const { t } = useLang()

  return (
    <main className={styles.page}>
      <Link to="/" className={styles.back}>
        <ArrowLeft size={18} /> {t.nav.home}
      </Link>
      <article className={styles.article}>
        <h1 className={styles.h1}>{t.privacy.title}</h1>
        <p className={styles.meta}>{t.privacy.lastUpdate}: {LAST_UPDATE}</p>
        <p className={styles.intro}>{t.privacy.intro}</p>
        {t.privacy.sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2 className={styles.h2}>{section.title}</h2>
            <p className={styles.p}>{section.content}</p>
          </section>
        ))}
      </article>
    </main>
  )
}
