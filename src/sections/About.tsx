import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/content'

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="bg-paper-deep py-20 outline-none lg:py-32"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading id="about-title" eyebrow="About me" title={<>Design that <em>makes sense</em> to people.</>} />
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-ink/80">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {profile.principles.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={0.1 + i * 0.08} className="h-full rounded-2xl border border-ink/10 bg-paper p-6">
                  <span className="font-display text-3xl text-accent">0{i + 1}</span>
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
