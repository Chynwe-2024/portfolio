import type { CaseStudy, Img } from '../../types/caseStudy'

/** What the home page card and the case study URL need. Full case study content is added per project as it's finished. */
export type ProjectSummary = Pick<CaseStudy, 'slug' | 'order' | 'name' | 'tagline' | 'card'>

const cover = (slug: string, alt: string): Img => ({ src: `/images/${slug}/cover.webp`, alt, width: 668, height: 520 })

/** All projects in case-study order (01–05). Copy is from the Figma home page. */
export const projects: ProjectSummary[] = [
  {
    slug: 'fundex',
    order: 1,
    name: 'Fundex',
    tagline: 'Real-time money, no surprises',
    card: {
      category: 'Fintech · Mobile app',
      summary:
        'A mobile banking app built around trust: honest onboarding, clear security setup, transfers with real-time status and fees, bills with no silent failures, and savings you can verify.',
      cover: cover('fundex', 'Three Fundex mobile banking screens on phones against a navy background'),
      background: 'navy',
    },
  },
  {
    slug: 'learnflix',
    order: 2,
    name: 'LearnFlix',
    tagline: 'Where knowledge goes live',
    card: {
      category: 'Edtech · Website + web app',
      summary:
        'Live events, replays, verified mentors and certified courses in one platform — designed across learner, creator, mentor and admin journeys.',
      cover: cover('learnflix', 'LearnFlix website home page in a browser window on a soft blue background'),
      background: 'soft-blue',
    },
  },
  {
    slug: 'silky',
    order: 3,
    name: 'Silky Hodgepodge',
    tagline: 'Sharp is the new loud',
    card: {
      category: 'Fashion · E-commerce',
      summary:
        'A bold menswear storefront built around Friday drops: catalogue, product detail, lookbook and a friction-light checkout.',
      cover: cover(
        'silky',
        'Silky Hodgepodge storefront home page with the “Sharp is the new loud” headline beside a model in a dark green double-breasted suit and red tie',
      ),
      background: 'soft-blue',
    },
  },
  {
    slug: 'chopwell',
    order: 4,
    name: 'Chopwell',
    tagline: 'Taste the difference, delivered',
    card: {
      category: 'Food delivery · Website + ordering',
      summary:
        'Food discovery for Lagos: browse restaurants and bukas by craving, see exactly what’s on the plate, then order and track it hot to your door.',
      cover: cover('chopwell', 'Chopwell food ordering website in a browser window on a soft blue background'),
      background: 'soft-blue',
    },
  },
  {
    slug: 'maison',
    order: 5,
    name: 'Maison',
    tagline: 'Built right, built to last',
    card: {
      category: 'Construction · Website + client portal',
      summary:
        'A marketing site plus client and staff portals for a design-and-build firm: quotes, site visits, e-signing, deposits and live project tracking.',
      cover: cover('maison', 'Maison construction website in a browser window beside the client portal on a phone'),
      background: 'soft-blue',
    },
  },
]

export function projectSummary(slug: string) {
  return projects.find((p) => p.slug === slug)!
}
