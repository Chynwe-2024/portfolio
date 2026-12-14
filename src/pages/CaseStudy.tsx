import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { getNextProject, getProject } from '../data/caseStudies'
import { mailto } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

/**
 * Case study page. The full case study layouts are still being built from Figma,
 * so for now every project shows its cover, summary and a “coming soon” note.
 */
export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const project = getProject(slug)
  usePageMeta(project ? `${project.name} case study` : 'Project not found', project?.card.summary)

  if (!project) return <NotFound />

  const next = getNextProject(project.slug)
  const number = String(project.order).padStart(2, '0')

  return (
    <article>
      <header className="container-page flex flex-col gap-8 pt-14 pb-14 lg:pt-24 lg:pb-16">
        <SectionLabel>{`( Case study ${number} / 05 )`}</SectionLabel>
        <h1 className="font-display text-[clamp(2.75rem,8.3vw,7.5rem)] leading-[0.92] font-bold tracking-[-0.045em] text-navy uppercase">
          {project.name} — <span className="text-cobalt">{project.tagline}</span>
        </h1>
        <p className="max-w-[1000px] text-[clamp(1.25rem,1.8vw,1.625rem)] leading-[1.45] text-navy">{project.card.summary}</p>
        <p className="label text-muted">{project.card.category}</p>
      </header>

      <div className="container-page">
        <Reveal>
          <img
            src={project.card.cover.src}
            alt={project.card.cover.alt}
            width={project.card.cover.width}
            height={project.card.cover.height}
            fetchPriority="high"
            className={`mx-auto w-full max-w-[1000px] rounded-[20px] ${project.card.background === 'navy' ? 'bg-navy' : 'bg-soft-blue'}`}
          />
        </Reveal>
      </div>

      <section aria-labelledby="soon-title" className="container-page py-20 lg:py-28">
        <div className="mx-auto flex max-w-[1000px] flex-col gap-6 rounded-[20px] bg-soft-blue p-8 sm:p-12">
          <p className="label text-coral">Coming soon</p>
          <h2 id="soon-title" className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-navy">
            The full {project.name} case study is on its way.
          </h2>
          <p className="max-w-[640px] text-[17px] leading-[1.5] text-muted">
            I’m putting the finishing touches on the write-up: research, flows, design system and final screens. Want a walkthrough
            in the meantime? I’m happy to share the files.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={mailto}>Ask for a walkthrough</Button>
            <Button to="/#work" variant="outline">
              All work
            </Button>
          </div>
        </div>
      </section>

      <Link to={`/work/${next.slug}`} className="group block bg-cobalt text-ivory">
        <span className="container-page flex flex-col gap-3 py-16 lg:py-20">
          <span className="label">Next project</span>
          <span className="font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1] font-bold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1">
            {next.name} — {next.tagline} →
          </span>
        </span>
      </Link>
    </article>
  )
}
