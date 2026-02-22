import { useLang } from '../context/LangContext'
import styles from './About.module.css'

export function About() {
  const { t } = useLang()

  return (
    <section className={styles.about} id="about">
      <div className={styles.inner}>
        <div className={styles.iconWrap} aria-hidden />
        <h2 className={styles.title}>{t.about.title}</h2>
        <p className={styles.text}>{t.about.text}</p>
        <p className={styles.years}>8 años de experiencia en el mercado internacional / 8 years of experience in the international market.</p>
      </div>
    </section>
  )
}
