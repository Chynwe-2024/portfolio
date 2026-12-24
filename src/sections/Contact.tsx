import arrowNavyLg from '../assets/icons/arrow-navy-lg.svg'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { contactOptions, emailHref, profile } from '../data/site'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-cobalt text-ivory">
      <div className="container-page flex flex-col gap-12 py-24 lg:gap-16 lg:py-[140px]">
        <SectionLabel light>( Let’s work together )</SectionLabel>

        <h2
          id="contact-title"
          className="font-display text-[clamp(2.5rem,5.85vw,5.25rem)] leading-[0.96] font-bold tracking-[-0.035em] uppercase"
        >
          Have a project in mind?
          <br />
          Let’s make it <span className="serif-accent">meaningful.</span>
        </h2>

        <a
          href={emailHref}
          target="_blank"
          rel="noreferrer"
          className="w-fit font-display text-[clamp(1.5rem,4.45vw,4rem)] leading-[0.96] font-bold tracking-[-0.035em] break-all underline decoration-from-font underline-offset-[0.12em] hover:text-coral sm:break-normal"
        >
          {profile.email} ↗
        </a>

        <ul className="grid gap-6 md:grid-cols-3">
          {contactOptions.map((opt, i) => {
            const external = opt.href.startsWith('http')
            return (
              <li key={opt.label}>
                <Reveal delay={i * 0.06}>
                  <a
                    href={opt.href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex flex-col gap-10 rounded-[20px] bg-ivory p-8 text-navy transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="flex items-start justify-between">
                      <span className="label text-coral">{opt.label}</span>
                      <img
                        src={arrowNavyLg}
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                    <span className="flex flex-col gap-1.5">
                      <span className="font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.012em]">{opt.title}</span>
                      <span className="text-[17px] leading-[1.5] break-words text-muted">{opt.detail}</span>
                    </span>
                  </a>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <p className="label">Based in Lagos, Nigeria · Available for remote work worldwide · Replies within 24 hours</p>
      </div>
    </section>
  )
}
