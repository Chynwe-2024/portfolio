import { Link } from 'react-router-dom'
import type { ProjectSummary } from '../../data/caseStudies'
import { emailHref } from '../../data/site'
import type { CaseStudy } from '../../types/caseStudy'
import { Button } from '../Button'
import { Reveal } from '../Reveal'
import { SectionLabel } from '../SectionLabel'
import { BlockView, BrowserFrame, Picture } from './Blocks'

const toneClass = {
  light: 'bg-ivory text-navy',
  soft: 'bg-soft-blue text-navy',
  navy: 'bg-navy text-ivory',
} as const

/** Full case study page: hero → hero visual → snapshot → numbered sections → next project. */
export function CaseStudyView({ study, next, total }: { study: CaseStudy; next: ProjectSummary; total: number }) {
  const { snapshot } = study
  const snapshotItems = [
    { label: 'Project type', value: snapshot.projectType },
    { label: 'My role', value: snapshot.role },
    { label: 'Platform', value: snapshot.platform },
  ]

  return (
    <article>
      {/* 01 · Hero */}
      <header className="container-page flex flex-col gap-8 pt-14 pb-14 lg:pt-24 lg:pb-20">
        <SectionLabel>{`( Case study ${String(study.order).padStart(2, '0')} / ${String(total).padStart(2, '0')} )`}</SectionLabel>
        <h1 className="font-display text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[0.96] font-bold tracking-[-0.035em] text-navy uppercase">
          {study.name} <span className="text-cobalt">— {study.tagline}</span>
        </h1>
        <p className="max-w-[1000px] text-[clamp(1.25rem,2.1vw,1.875rem)] leading-[1.25] tracking-[-0.014em] text-navy">{study.valueProp}</p>
      </header>

      {/* Hero visual (exported with its coloured band) */}
      <div style={{ backgroundColor: study.hero.background }}>
        {study.hero.frame === 'browser' ? (
          <div className="container-page py-10 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-[1160px]">
              <BrowserFrame image={study.hero.image} eager />
            </div>
          </div>
        ) : (
          <Picture image={study.hero.image} eager className="mx-auto block w-full max-w-[1440px]" />
        )}
      </div>

      {/* 02 · Project snapshot */}
      <section aria-label="Project snapshot" className="container-page pt-16">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {snapshotItems.map((item) => (
            <div key={item.label} className="flex flex-col gap-2.5 border-t border-navy pt-[18px]">
              <dt className="label text-coral">{item.label}</dt>
              <dd className="text-[17px] leading-[1.5] text-navy">{item.value}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-3.5 border-t border-navy pt-[18px]">
            <dt className="label text-coral">Tools</dt>
            <dd>
              <ul className="grid grid-cols-2 gap-2.5">
                {snapshot.tools.map((tool) => (
                  <li key={tool.name} className="flex h-11 items-center gap-2.5 rounded-[12px] border border-[#d8d3c4] bg-white pr-3 pl-2.5">
                    <img src={tool.logo} alt="" width={24} height={24} className="size-6 object-contain" />
                    <span className="truncate text-sm font-semibold text-navy">{tool.name}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

      {/* 03–13 · Sections */}
      {study.sections.map((section) => {
        const tone = section.tone ?? 'light'
        return (
          <section key={section.number} aria-labelledby={`s-${section.number}`} className={toneClass[tone]}>
            <div className="container-page flex flex-col gap-12 py-24 lg:gap-16 lg:py-[140px]">
              <div className="grid gap-5 lg:grid-cols-[437px_1fr] lg:gap-6">
                <p className="label flex flex-col gap-2">
                  <span className="text-coral">{section.number}</span>
                  <span>{section.label}</span>
                </p>
                <h2
                  id={`s-${section.number}`}
                  className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[0.96] font-bold tracking-[-0.035em]"
                >
                  {section.title}
                </h2>
              </div>
              {section.blocks.map((block, i) => (
                <BlockView key={i} block={block} tone={tone} />
              ))}
            </div>
          </section>
        )
      })}

      {/* 14 · Next project */}
      <section aria-label="Next project" className="bg-cobalt text-ivory">
        <div className="container-page flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-24">
          <Reveal className="flex flex-col gap-4">
            <p className="label">Next project →</p>
            <Link
              to={`/work/${next.slug}`}
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1] font-bold tracking-[-0.03em] hover:underline"
            >
              {next.name} — {next.tagline}
            </Link>
          </Reveal>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Button to={`/work/${next.slug}`} variant="light">
              View next project
            </Button>
            <Button href={emailHref} variant="light">
              Email me about a project
            </Button>
          </div>
        </div>
      </section>
    </article>
  )
}
