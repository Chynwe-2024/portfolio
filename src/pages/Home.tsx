import { usePageMeta } from '../hooks/usePageMeta'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Hero } from '../sections/Hero'
import { Process } from '../sections/Process'
import { Services } from '../sections/Services'
import { Work } from '../sections/Work'

export default function Home() {
  usePageMeta(null)
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Process />
      <Services />
      <Contact />
    </>
  )
}
