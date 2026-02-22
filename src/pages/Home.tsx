import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { Markets } from '../components/Markets'
import { Gallery } from '../components/Gallery'
import { Contact } from '../components/Contact'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Markets />
      <Gallery />
      <Contact />
    </>
  )
}
