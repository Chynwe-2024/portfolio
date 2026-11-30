import { ArrowUp } from 'lucide-react'
import { profile } from '../data/content'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-night text-paper">
      <div className="container-page flex flex-col gap-8 border-t border-white/10 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-paper/60">
          © {year} {profile.name}. Designed &amp; built with care.
        </p>
        <SocialLinks tone="light" />
        <a
          href="#top"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-paper/80 transition-colors hover:text-paper"
        >
          Back to top
          <span className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-accent group-hover:bg-accent">
            <ArrowUp className="size-4" aria-hidden="true" />
          </span>
        </a>
      </div>
    </footer>
  )
}
