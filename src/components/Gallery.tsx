import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang } from '../context/LangContext'
import styles from './Gallery.module.css'

const slides = [
  'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80',
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80',
]

export function Gallery() {
  const { t } = useLang()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const goPrev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)
  const goNext = () => setIndex((i) => (i + 1) % slides.length)

  return (
    <section className={styles.gallery} id="gallery">
      <h2 className={styles.title}>{t.gallery.title}</h2>
      <div className={styles.slider}>
        <button
          type="button"
          className={styles.arrow}
          onClick={goPrev}
          aria-label="Anterior"
        >
          <ChevronLeft size={32} />
        </button>
        <div className={styles.slideWrap}>
          {slides.map((src, i) => (
            <div
              key={src}
              className={`${styles.slide} ${i === index ? styles.slideActive : ''}`}
              aria-hidden={i !== index}
            >
              <img src={src} alt="" />
            </div>
          ))}
        </div>
        <button
          type="button"
          className={styles.arrow}
          onClick={goNext}
          aria-label="Siguiente"
        >
          <ChevronRight size={32} />
        </button>
      </div>
      <div className={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? styles.dotActive : styles.dot}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  )
}
