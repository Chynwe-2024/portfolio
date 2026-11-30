export interface NavItem {
  label: string
  /** Section id on the home page */
  id: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface CaseStudySection {
  heading: string
  body: string[]
  bullets?: string[]
}

export interface ProcessStep {
  title: string
  description: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  summary: string
  tags: string[]
  year?: string
  role: string
  platform: string
  tools: string[]
  /** Optional cover image path (e.g. /images/learnflix-cover.webp). Falls back to an illustrated mock. */
  cover?: string
  coverAlt?: string
  /** Optional live prototype / Figma link */
  prototypeUrl?: string
  sections: CaseStudySection[]
  process: ProcessStep[]
  learnings: string[]
}
