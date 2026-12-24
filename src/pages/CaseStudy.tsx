import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { CaseStudyView } from '../components/caseStudy/CaseStudyView'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { caseStudies, getNextProject, getProject, projects, type ProjectSummary } from '../data/caseStudies'
import { emailHref } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const project = getProject(slug)
  const study = slug ? caseStudies[slug] : undefined
  usePageMeta(project ? `${project.name} case study` : 'Project not found', study?.valueProp ?? project?.card.summary)

  if (!project) return <NotFound />
  const next = getNextProject(project.slug)

  if (study) return <CaseStudyView key={study.slug} study={study} next={next} total={projects.length} />
  return <ComingSoon project={project} next={next} />
}

/** Shown for projects whose full case study hasn't been published yet. */
function ComingSoon({ project, next }: { project: ProjectSummary; next: ProjectSummary }) {
  const number = String(project.order).padStart(2, '0')
  return (
    <article>
      <header className="container-page flex flex-col gap-8 pt-14 pb-14 lg:pt-24 lg:pb-16">
        <SectionLabel>{`( Case study ${number} / ${String(projects.length).padStart(2, '0')} )`}</SectionLabel>
        <h1 className="font-display text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[0.96] font-bold tracking-[-0.035em] text-navy uppercase">
          {project.name} <span className="text-cobalt">— {project.tagline}</span>
        </h1>
        <p className="max-w-[1000px] text-[clamp(1.25rem,2.1vw,1.875rem)] leading-[1.25] text-navy">{project.card.summary}</p>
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
            <Button href={emailHref}>Ask for a walkthrough</Button>
            <Button to="/#work" variant="outline">
              All work
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Next project" className="bg-cobalt text-ivory">
        <div className="container-page flex flex-col gap-4 py-16 lg:py-20">
          <p className="label">Next project →</p>
          <Link to={`/work/${next.slug}`} className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1] font-bold tracking-[-0.03em] hover:underline">
            {next.name} — {next.tagline}
          </Link>
        </div>
      </section>
    </article>
  )
}
