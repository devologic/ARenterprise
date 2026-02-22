import { Mail, Building2, Hash, MapPin } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Contact.module.css'

const EMAIL = 'info@arenterprises.world'
const COMPANY = 'AR ENTERPRISES LLC'
const TAX_ID = 'B26023419'
const ADDRESS = 'Tbilisi - Georgia'

export function Contact() {
  const { t } = useLang()

  return (
    <section className={styles.contact} id="contact">
      <h2 className={styles.title}>{t.contact.title}</h2>
      <div className={styles.grid}>
        <a href={`mailto:${EMAIL}`} className={styles.item}>
          <Mail size={24} aria-hidden />
          <span className={styles.label}>{t.contact.email}</span>
          <span className={styles.value}>{EMAIL}</span>
        </a>
        <div className={styles.item}>
          <Building2 size={24} aria-hidden />
          <span className={styles.label}>{t.contact.company}</span>
          <span className={styles.value}>{COMPANY}</span>
        </div>
        <div className={styles.item}>
          <Hash size={24} aria-hidden />
          <span className={styles.label}>{t.contact.id}</span>
          <span className={styles.value}>{TAX_ID}</span>
        </div>
        <div className={styles.item}>
          <MapPin size={24} aria-hidden />
          <span className={styles.label}>{t.contact.address}</span>
          <span className={styles.value}>{ADDRESS}</span>
        </div>
      </div>
    </section>
  )
}
