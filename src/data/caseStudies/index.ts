import type { CaseStudy } from '../../types/caseStudy'
import { chopwell } from './chopwell'
import { fundex } from './fundex'
import { learnflix } from './learnflix'
import { maison } from './maison'
import { projects } from './projects'
import { silky } from './silky'

export { projects, type ProjectSummary } from './projects'

/** Finished case studies, keyed by slug. Projects without an entry show a “coming soon” page. */
export const caseStudies: Partial<Record<string, CaseStudy>> = { chopwell, fundex, learnflix, maison, silky }

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}

/** The project after this one, wrapping from the last back to the first. */
export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

/** Home page grid layout from Figma: column A = Fundex, LearnFlix, Maison; column B (offset) = Silky, Chopwell. */
export const homeColumns: [string[], string[]] = [
  ['fundex', 'learnflix', 'maison'],
  ['silky', 'chopwell'],
]
