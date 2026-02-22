import { MapPin } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Markets.module.css'

const marketItems: Array<{ key: string; titleKey: 'asia' | 'latam' | 'europe'; descKey: 'asiaDesc' | 'latamDesc' | 'europeDesc' }> = [
  { key: 'asia', titleKey: 'asia', descKey: 'asiaDesc' },
  { key: 'latam', titleKey: 'latam', descKey: 'latamDesc' },
  { key: 'europe', titleKey: 'europe', descKey: 'europeDesc' },
]

export function Markets() {
  const { t } = useLang()
  const m = t.markets

  return (
    <section className={styles.markets} id="markets">
      <h2 className={styles.title}>{m.title}</h2>
      <div className={styles.grid}>
        {marketItems.map(({ key, titleKey, descKey }) => (
          <article key={key} className={styles.card}>
            <div className={styles.iconWrap}>
              <MapPin size={28} strokeWidth={1.5} aria-hidden />
            </div>
            <h3 className={styles.cardTitle}>{m[titleKey]}</h3>
            <p className={styles.cardDesc}>{m[descKey]}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
