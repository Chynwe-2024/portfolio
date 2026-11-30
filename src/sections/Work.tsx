import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/content'

export function Work() {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="py-20 outline-none lg:py-32">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="work-title" eyebrow="Selected work" title={<>Featured <em>projects</em></>} />
          <p className="max-w-sm text-muted">
            A closer look at how I approach problems — from research and structure to the final interface.
          </p>
        </Reveal>

        <ul className="mt-14 flex flex-col gap-24 lg:mt-20 lg:gap-32">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Reveal>
                <ProjectCard project={project} index={i} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
