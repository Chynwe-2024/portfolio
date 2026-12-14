import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { homeColumns, projects } from '../data/caseStudies'
import { work } from '../data/site'

const bySlug = (slug: string) => projects.find((c) => c.slug === slug)!

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-page flex flex-col gap-14 pt-28 pb-20 lg:gap-20 lg:pt-40">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-7">
          <SectionLabel>( Projects )</SectionLabel>
          <h2 id="work-title" className="display-xl text-navy">
            Selected
            <br />
            Work <span className="serif-accent text-cobalt">({String(projects.length).padStart(2, '0')})</span>
          </h2>
        </div>
        <p className="max-w-[380px] text-[17px] leading-[1.5] text-muted">{work.intro}</p>
      </div>

      {/* Mobile/tablet: a single list in case-study order. Desktop: the staggered two-column grid from Figma. */}
      <ul className="grid gap-16 md:grid-cols-2 md:gap-x-6 lg:hidden">
        {projects.map((study) => (
          <li key={study.slug}>
            <ProjectCard study={study} />
          </li>
        ))}
      </ul>
      <div className="hidden gap-6 lg:grid lg:grid-cols-2">
        {homeColumns.map((column, i) => (
          <ul key={i} className={`flex flex-col gap-24 ${i === 1 ? 'pt-[220px]' : ''}`}>
            {column.map((slug) => (
              <li key={slug}>
                <Reveal>
                  <ProjectCard study={bySlug(slug)} />
                </Reveal>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
