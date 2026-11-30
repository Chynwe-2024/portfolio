import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { skillGroups, tools } from '../data/content'

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="py-20 outline-none lg:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="skills-title" eyebrow="Skills & tools" title={<>What I bring <em>to the table</em></>} />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08} className="bg-paper p-7 sm:p-9">
              <h3 className="flex items-baseline gap-3 text-lg font-semibold">
                <span className="font-display text-2xl text-accent">0{i + 1}</span>
                {group.title}
              </h3>
              <ul className="mt-6 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted">
                    <span className="size-1.5 shrink-0 rounded-full bg-ink/30" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <h3 className="eyebrow shrink-0">Toolkit</h3>
          <ul className="flex flex-wrap gap-2.5">
            {tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                {tool}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
