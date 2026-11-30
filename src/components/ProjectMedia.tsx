import type { Project } from '../types'
import { LearnFlixMock } from './LearnFlixMock'

interface ProjectMediaProps {
  project: Project
  priority?: boolean
  className?: string
}

/**
 * Shows a project's cover image (lazy-loaded) inside a browser frame or,
 * when no image is provided, the illustrated interface mock.
 */
export function ProjectMedia({ project, priority = false, className = '' }: ProjectMediaProps) {
  const label = project.coverAlt ?? `${project.title} interface preview`
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-ink/10 bg-night shadow-[0_30px_60px_-30px_rgba(20,20,20,0.45)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-night-soft px-4 py-2.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 hidden truncate rounded-md bg-white/5 px-3 py-0.5 text-[11px] text-white/40 sm:block">
          {project.slug}.app
        </span>
      </div>
      <div className="@container aspect-[16/10] w-full">
        {project.cover ? (
          <img
            src={project.cover}
            alt={label}
            className="h-full w-full object-cover"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            width={1600}
            height={1000}
          />
        ) : (
          <div role="img" aria-label={label} className="h-full w-full">
            <LearnFlixMock />
          </div>
        )}
      </div>
    </figure>
  )
}
