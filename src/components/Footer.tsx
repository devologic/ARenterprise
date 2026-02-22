import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import styles from './Footer.module.css'

export function Footer() {
  const { t } = useLang()

  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.links}>
          <Link to="/terminos-y-condiciones">{t.nav.terms}</Link>
          <span className={styles.sep}>·</span>
          <Link to="/politica-de-privacidad">{t.nav.privacy}</Link>
        </div>
        <p className={styles.rights}>
          AR ENTERPRISES LLC © {new Date().getFullYear()}. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
