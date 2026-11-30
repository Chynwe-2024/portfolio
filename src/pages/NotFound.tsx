import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-start justify-center pt-28 pb-20">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-6xl leading-none sm:text-8xl">
        This page <em className="text-accent">wandered off.</em>
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted">The page you’re looking for doesn’t exist or has been moved.</p>
      <ButtonLink to="/" className="mt-10">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back home
      </ButtonLink>
    </section>
  )
}
