import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { about, profile } from '../data/site'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page pt-20 pb-20 lg:pt-[116px]">
      <SectionLabel>( About me )</SectionLabel>
      <h2 id="about-title" className="sr-only">
        About me
      </h2>

      <div className="mt-8 grid gap-10 lg:mt-[37px] lg:grid-cols-[437px_1fr] lg:gap-6">
        <Reveal>
          <img
            src="/images/home/about.webp"
            alt="Chinwendu Adiole at work"
            width={437}
            height={500}
            loading="lazy"
            className="aspect-[437/500] w-full rounded-[20px] bg-soft-blue object-cover"
          />
        </Reveal>

        <div className="flex flex-col gap-12 lg:gap-14 lg:pt-14 lg:pl-24">
          <Reveal>
            <p className="text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.25] tracking-[-0.014em] text-navy">
              {about.lead}
              <span className="text-navy/40">{about.rest}</span>
            </p>
          </Reveal>

          <dl className="grid gap-6 sm:grid-cols-3">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse gap-2.5 border-t border-navy pt-5">
                <dt className="max-w-[250px] text-sm leading-[1.5] text-muted">{fact.label}</dt>
                <dd className="font-display text-[56px] leading-[0.96] font-bold tracking-[-0.035em] text-cobalt">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <Button href={profile.linkedin.href} variant="outline">
              Connect on LinkedIn
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
