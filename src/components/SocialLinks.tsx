import { ArrowUpRight } from 'lucide-react'
import { socials } from '../data/content'

interface SocialLinksProps {
  className?: string
  tone?: 'dark' | 'light'
}

export function SocialLinks({ className = '', tone = 'dark' }: SocialLinksProps) {
  if (socials.length === 0) return null
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-1 text-sm font-semibold transition-colors ${
              tone === 'light' ? 'text-paper/80 hover:text-paper' : 'text-ink/80 hover:text-accent'
            }`}
          >
            {s.label}
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
