import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { ButtonLink } from '../components/Button'
import { profile } from '../data/content'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      {/* Soft background accents */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-accent-soft blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 size-[24rem] rounded-full bg-paper-deep blur-3xl" />

      <div className="container-page relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-paper/70 px-4 py-2 text-xs font-semibold sm:text-sm"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </motion.p>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease }}
          className="mt-8 max-w-5xl font-display text-[clamp(2.9rem,9vw,7.5rem)] leading-[0.95] tracking-tight"
        >
          <span className="block text-muted">Hi, I’m {profile.firstName} —</span>
          <span className="block">
            a <em className="text-accent">product designer</em> crafting clear, human-centred experiences.
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-10 flex flex-col gap-10 lg:mt-14 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.intro}</p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/#work">
              View my work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
              Get in touch
              <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
            </ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
