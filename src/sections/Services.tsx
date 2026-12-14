import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { services } from '../data/site'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="container-page flex flex-col gap-14 py-28 lg:gap-20 lg:py-40">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-7">
          <SectionLabel>( Services )</SectionLabel>
          <h2 id="services-title" className="display-xl text-navy">
            Built to make
            <br />
            you <span className="serif-accent text-cobalt">stand</span> out
          </h2>
        </div>
        <p className="max-w-[360px] text-[17px] leading-[1.5] text-muted">{services.intro}</p>
      </div>

      <ul className="grid gap-14 md:grid-cols-3 md:gap-6">
        {services.items.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 0.06} className="flex flex-col gap-[22px]">
              <img
                src={item.image}
                alt=""
                width={437}
                height={520}
                loading="lazy"
                className="aspect-[437/520] w-full rounded-[20px] object-cover"
              />
              <h3 className="flex items-baseline gap-3.5 font-semibold">
                <span className="label text-coral">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-[clamp(1.5rem,2.1vw,1.875rem)] leading-[1.15] tracking-[-0.02em] text-navy">
                  {item.title}
                </span>
              </h3>
              <p className="text-[17px] leading-[1.5] text-muted">{item.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
