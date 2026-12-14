import { Button } from '../components/Button'
import { SectionLabel } from '../components/SectionLabel'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-start justify-center gap-8 py-20">
      <SectionLabel>( Error 404 )</SectionLabel>
      <h1 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] font-bold tracking-[-0.045em] text-navy uppercase">
        This page <span className="serif-accent text-coral">wandered</span> off.
      </h1>
      <p className="max-w-md text-[17px] leading-[1.5] text-muted">The page you’re looking for doesn’t exist or has been moved.</p>
      <Button to="/">Back home</Button>
    </section>
  )
}
