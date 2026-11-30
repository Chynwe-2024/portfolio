import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ButtonLink } from '../components/Button'
import { ProjectMedia } from '../components/ProjectMedia'
import { Reveal } from '../components/Reveal'
import { profile, projects } from '../data/content'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? projects[index] : undefined
  usePageMeta(project ? `${project.title} case study` : 'Project not found', project?.summary)

  if (!project) return <NotFound />

  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined

  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Platform', value: project.platform },
    { label: 'Tools', value: project.tools.join(', ') },
    ...(project.year ? [{ label: 'Year', value: project.year }] : []),
  ]

  return (
    <article>
      {/* Header */}
      <header className="pt-28 sm:pt-36">
        <div className="container-page">
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            Back to work
          </Link>

          <Reveal>
            <p className="eyebrow mt-10">Case study — {project.tags.join(' · ')}</p>
            <h1 className="mt-5 font-display text-[clamp(3.5rem,12vw,9rem)] leading-[0.9] tracking-tight">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted sm:text-2xl">{project.tagline}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-2 font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      <div className="container-page mt-12 lg:mt-16">
        <Reveal>
          <ProjectMedia project={project} priority />
        </Reveal>
      </div>

      {/* Overview */}
      <section aria-labelledby="overview" className="container-page grid gap-8 py-20 lg:grid-cols-12 lg:py-28">
        <h2 id="overview" className="eyebrow lg:col-span-4">
          Overview
        </h2>
        <Reveal className="lg:col-span-8">
          <p className="font-display text-3xl leading-snug sm:text-4xl">{project.summary}</p>
        </Reveal>
      </section>

      {/* Content sections */}
      <div className="container-page flex flex-col gap-20 pb-20 lg:gap-24 lg:pb-28">
        {project.sections.map((section) => (
          <section key={section.heading} className="grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">{section.heading}</h2>
            </Reveal>
            <Reveal delay={0.08} className="space-y-5 text-lg leading-relaxed text-ink/80 lg:col-span-8">
              {section.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {section.bullets && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex gap-3 rounded-xl bg-paper-deep p-5 text-base">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </section>
        ))}
      </div>

      {/* Process */}
      <section aria-labelledby="process" className="bg-night py-20 text-paper lg:py-28">
        <div className="container-page">
          <p className="eyebrow text-paper/60">How I worked</p>
          <h2 id="process" className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl">
            Design <em className="text-accent">process</em>
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {project.process.map((step, i) => (
              <li key={step.title} className="bg-night p-7">
                <Reveal delay={i * 0.06}>
                  <span className="font-display text-4xl text-accent">0{i + 1}</span>
                  <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/65">{step.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Learnings */}
      <section aria-labelledby="learnings" className="container-page grid gap-8 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <h2 id="learnings" className="font-display text-4xl leading-tight sm:text-5xl">
            Key learnings
          </h2>
        </div>
        <ol className="space-y-6 lg:col-span-8">
          {project.learnings.map((l, i) => (
            <li key={l}>
              <Reveal delay={i * 0.06} className="flex gap-6 border-b border-line pb-6">
                <span className="font-display text-2xl text-accent">0{i + 1}</span>
                <p className="text-lg leading-relaxed text-ink/80">{l}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-line py-16 lg:py-20">
        <div className="container-page flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {next ? (
            <Link to={`/work/${next.slug}`} className="group">
              <span className="eyebrow">Next project</span>
              <span className="mt-2 flex items-center gap-3 font-display text-5xl transition-colors group-hover:text-accent">
                {next.title}
                <ArrowRight className="size-8 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ) : (
            <div>
              <p className="eyebrow">Like what you see?</p>
              <p className="mt-2 font-display text-4xl sm:text-5xl">Let’s build something together.</p>
            </div>
          )}
          <div className="flex flex-col gap-3 sm:flex-row">
            {project.prototypeUrl && (
              <ButtonLink href={project.prototypeUrl} external variant="secondary">
                View prototype
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            )}
            <ButtonLink to="/#work" variant="secondary">
              <ArrowLeft className="size-4" aria-hidden="true" />
              All work
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`}>
              Get in touch
              <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </article>
  )
}
