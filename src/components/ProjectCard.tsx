import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'
import { ProjectMedia } from './ProjectMedia'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="group relative grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7">
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <ProjectMedia project={project} />
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="eyebrow">
          {String(index + 1).padStart(2, '0')} — {project.tags.join(' · ')}
        </p>
        <h3 className="mt-4 font-display text-5xl leading-none tracking-tight sm:text-6xl">
          {/* The ::after overlay makes the whole card clickable with a single link. */}
          <Link to={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-muted">{project.tagline}</p>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
          <div>
            <dt className="text-muted">Role</dt>
            <dd className="mt-1 font-semibold">{project.role}</dd>
          </div>
          <div>
            <dt className="text-muted">Platform</dt>
            <dd className="mt-1 font-semibold">{project.platform}</dd>
          </div>
        </dl>

        <span className="mt-8 inline-flex items-center gap-3 text-sm font-semibold" aria-hidden="true">
          <span className="border-b border-ink pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
            View case study
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-ink text-paper transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent">
            <ArrowUpRight className="size-4" />
          </span>
        </span>
      </div>
    </article>
  )
}
