/**
 * Data model for case study pages. Every case study in Figma follows the same
 * template: hero → snapshot → numbered sections (03–13) → next project.
 * Each numbered section is a header plus an ordered list of content blocks.
 */

/** An exported image. width/height are the 1x CSS size from Figma (used for aspect ratio). */
export interface Img {
  src: string
  alt: string
  width: number
  height: number
}

export interface Tool {
  name: string
  /** Logo image path, e.g. /images/tools/figma.webp */
  logo: string
}

export interface GalleryItem {
  image: Img
  caption?: string
  /** Draw a browser window around the image (for exports that are just the page, without the mockup chrome). */
  frame?: 'browser'
}

export interface CardItem {
  title: string
  text: string
}

export interface FeatureNote {
  label: string
  text: string
  /** Label shown in cobalt instead of muted (e.g. “Key decision”). */
  highlight?: boolean
}

export type Block =
  /**
   * Paragraph(s), optionally preceded by a coral label. Indented to the content column.
   * size: body = 17px muted (default) · lead = 26px navy (e.g. “Research objective”).
   */
  | { type: 'text'; label?: string; text: string | string[]; size?: 'body' | 'lead' }
  /** Large italic serif quote, e.g. the “How might we…” statement. */
  | { type: 'quote'; label?: string; text: string }
  /** Side-by-side titled paragraphs, e.g. “The challenge / The opportunity”. */
  | { type: 'columns'; items: CardItem[] }
  /**
   * Numbered cards (01, 02, 03 are added automatically).
   * soft = soft-blue fill · white = white fill (for soft-blue sections) · navy = navy fill · outline = ivory outline (for navy sections)
   */
  | { type: 'cards'; label?: string; variant: 'soft' | 'white' | 'navy' | 'outline'; items: CardItem[] }
  /** Full-width information-architecture rows: a name followed by pill steps joined by arrows. */
  | { type: 'flows'; label?: string; flows: { name: string; steps: string[] }[] }
  /** Full-width soft-blue panel of screens. columns = items per row on desktop (default: one row of up to 5). */
  | { type: 'gallery'; label?: string; columns?: 1 | 2 | 3 | 4 | 5; items: GalleryItem[] }
  /** A single full-width visual (e.g. design-system sheet), optionally inside the soft-blue panel. */
  | { type: 'image'; image: Img; caption?: string; panel?: boolean }
  /** “Feature 0X” block: title + labelled notes, followed by a gallery of screens. */
  | { type: 'feature'; eyebrow: string; title: string; notes: FeatureNote[]; gallery: GalleryItem[] }
  /** Outline pill button linking out (e.g. the Figma prototype). Indented to the content column. */
  | { type: 'button'; label: string; href: string }

export interface CaseStudySection {
  /** Two-digit section number, e.g. "03". */
  number: string
  /** Eyebrow label, e.g. "The challenge". */
  label: string
  /** Large section heading. */
  title: string
  /** Background: ivory (default), soft blue (e.g. “Research & discovery”) or navy (e.g. “Outcomes & impact”). */
  tone?: 'light' | 'soft' | 'navy'
  blocks: Block[]
}

export interface CaseStudy {
  slug: string
  /** Position in the case study sequence (1–5), used for “Case study 0X / 05” and next project. */
  order: number
  /** Brand name, e.g. "LearnFlix" (or "Silky Hodgepodge"). */
  name: string
  /** Tagline after the em dash, e.g. "Where knowledge goes live". */
  tagline: string
  /** Hero paragraph under the title. */
  valueProp: string
  /** Home page project card. */
  card: {
    category: string
    summary: string
    cover: Img
    /** Cover background colour behind the mockup art. */
    background: 'navy' | 'soft-blue'
  }
  /** Large mockup under the hero, shown on a coloured band. */
  /** frame: 'browser' when the image is the bare page and should be shown in a browser window on the band. */
  hero: { image: Img; background: string; frame?: 'browser' }
  snapshot: {
    projectType: string
    role: string
    platform: string
    tools: Tool[]
  }
  sections: CaseStudySection[]
}
