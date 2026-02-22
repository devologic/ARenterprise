import { Megaphone, LineChart, Globe } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Services.module.css'

const icons = [Megaphone, LineChart, Globe]

export function Services() {
  const { t } = useLang()

  const items = [
    { title: t.services.marketing, desc: t.services.marketingDesc },
    { title: t.services.strategy, desc: t.services.strategyDesc },
    { title: t.services.expansion, desc: t.services.expansionDesc },
  ]

  return (
    <section className={styles.services} id="services">
      <h2 className={styles.title}>{t.services.title}</h2>
      <div className={styles.grid}>
        {items.map((item, i) => {
          const Icon = icons[i]
          return (
            <article key={item.title} className={styles.card}>
              <div className={styles.iconWrap}>
                <Icon size={32} strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
