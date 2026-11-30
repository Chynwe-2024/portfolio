import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  id?: string
  className?: string
  tone?: 'dark' | 'light'
}

export function SectionHeading({ eyebrow, title, id, className = '', tone = 'dark' }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className={`eyebrow ${tone === 'light' ? 'text-paper/60' : ''}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${
          tone === 'light' ? 'text-paper' : 'text-ink'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}
