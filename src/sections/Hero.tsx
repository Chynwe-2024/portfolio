import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { hero, emailHref } from '../data/site'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-page flex flex-col gap-10 pt-6 pb-16 lg:gap-12">
      <div className="grid gap-8 md:grid-cols-[minmax(0,436fr)_minmax(0,1fr)] lg:grid-cols-[436px_1fr_430px] lg:gap-6">
        <Reveal className="md:row-span-2 lg:row-span-1">
          <img
            src="/images/home/portrait.webp"
            alt="Portrait of Chinwendu Adiole"
            width={436}
            height={520}
            fetchPriority="high"
            className="aspect-[436/520] w-full rounded-[20px] object-cover"
          />
        </Reveal>

        <ul className="label flex flex-col gap-1.5 whitespace-nowrap lg:items-center">
          {hero.index.map((line, i) => (
            <li key={line} className={i === 0 ? 'text-muted' : 'text-navy'}>
              {line}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-6 md:justify-end lg:justify-start">
          <p className="max-w-[430px] text-[19px] leading-[1.5] text-navy">{hero.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={emailHref}>Email me</Button>
            <Button to="/#work" variant="outline">
              View my work
            </Button>
          </div>
        </div>
      </div>

      <h1
        id="hero-title"
        className="font-display text-[clamp(2.75rem,12vw,10.8125rem)] leading-[0.88] font-bold tracking-[-0.05em] text-navy uppercase"
      >
        Product <span className="serif-accent text-coral">&amp;</span>
        <br />
        UI/UX designer
      </h1>

      <div className="h-px bg-navy" />

      <ul className="label flex flex-wrap justify-between gap-x-8 gap-y-3 text-navy">
        {hero.disciplines.map((d) => (
          <li key={d}>{d}</li>
        ))}
        <li aria-hidden="true" className="hidden sm:block">
          ( Scroll ↓ )
        </li>
      </ul>
    </section>
  )
}
