import { Link } from 'react-router-dom'
import arrowWhite from '../assets/icons/arrow-white.svg'
import { caseStudies, type ProjectSummary } from '../data/caseStudies'

/** PF / Project Card: cover art, category, “Name — tagline” and summary. Hover reveals the “View case study” pill. */
export function ProjectCard({ study }: { study: ProjectSummary }) {
  const { card } = study
  const ready = Boolean(caseStudies[study.slug])
  return (
    <Link to={`/work/${study.slug}`} className="group flex flex-col gap-[18px]">
      <div
        className={`relative aspect-[668/520] overflow-hidden rounded-[20px] ${card.background === 'navy' ? 'bg-navy' : 'bg-soft-blue'}`}
      >
        <img
          src={card.cover.src}
          alt={card.cover.alt}
          width={card.cover.width}
          height={card.cover.height}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-6 left-6 inline-flex translate-y-2 items-center gap-2 rounded-full bg-coral py-3 pr-3.5 pl-[18px] text-[13px] leading-none font-semibold tracking-[0.04em] text-white uppercase opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          {ready ? 'View case study' : 'Case study coming soon'}
          <img src={arrowWhite} alt="" width={16} height={16} className="size-4" />
        </span>
      </div>
      <p className="label text-muted">{card.category}</p>
      <h3 className="font-display text-[clamp(1.5rem,2.1vw,1.875rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-navy transition-colors group-hover:text-cobalt">
        {study.name} — {study.tagline}
      </h3>
      <p className="text-[17px] leading-[1.5] text-muted">{card.summary}</p>
    </Link>
  )
}
