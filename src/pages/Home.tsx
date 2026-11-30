import { usePageMeta } from '../hooks/usePageMeta'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Hero } from '../sections/Hero'
import { Skills } from '../sections/Skills'
import { Work } from '../sections/Work'

export default function Home() {
  usePageMeta(
    null,
    'Portfolio of Chinwendu Adiole, a product designer crafting clear, human-centred digital products.',
  )
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Skills />
      <Contact />
    </>
  )
}
