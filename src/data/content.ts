/**
 * All editable site copy lives here.
 * Update text, links and projects in this file — components read from it.
 */
import type { NavItem, Project, SkillGroup, SocialLink } from '../types'

export const profile = {
  name: 'Chinwendu Adiole',
  firstName: 'Chinwendu',
  role: 'Product Designer',
  email: 'chinwenduadiole@gmail.com',
  headline: 'Designing clear, human-centred digital products.',
  intro:
    'I turn messy problems into calm, usable interfaces — from early research and user flows to polished, developer-ready UI.',
  availability: 'Open to product design roles & freelance projects',
  about: [
    'I’m a product designer who cares about the moment a product “just makes sense”. My work sits where user needs, business goals and visual craft meet.',
    'I start with people: understanding their goals, frustrations and context. From there I map flows, test ideas early with low-fidelity wireframes, and refine them into accessible, consistent interfaces backed by a reusable design system.',
    'I enjoy working closely with engineers and stakeholders, documenting decisions clearly so that what ships matches what was designed.',
  ],
  principles: [
    { title: 'Research first', text: 'Decisions grounded in real user insight, not assumptions.' },
    { title: 'Clarity over decoration', text: 'Every element earns its place on the screen.' },
    { title: 'Built to ship', text: 'Structured, documented files that hand off cleanly to development.' },
  ],
}

/**
 * Social links — leave `href` empty to hide a link.
 * Paste your LinkedIn / Behance / Dribbble URLs here.
 */
const allSocials: SocialLink[] = [
  { label: 'LinkedIn', href: '' },
  { label: 'Behance', href: '' },
  { label: 'Dribbble', href: '' },
  { label: 'GitHub', href: 'https://github.com/Chynwe-2024' },
]
export const socials = allSocials.filter((s) => s.href.trim() !== '')

export const navItems: NavItem[] = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Research & strategy',
    items: ['User interviews', 'Competitive analysis', 'Personas', 'User journeys', 'Usability testing'],
  },
  {
    title: 'Design',
    items: ['Information architecture', 'Wireframing', 'UI design', 'Interaction design', 'Prototyping', 'Responsive design'],
  },
  {
    title: 'Systems & handoff',
    items: ['Design systems', 'Components & variants', 'Accessibility (WCAG)', 'Developer handoff'],
  },
]

export const tools = ['Figma', 'FigJam', 'Figma Prototyping', 'Auto Layout', 'Variables']

export const projects: Project[] = [
  {
    slug: 'learnflix',
    title: 'LearnFlix',
    tagline: 'A streaming-style learning platform that makes picking up new skills feel effortless.',
    summary:
      'End-to-end product design for LearnFlix — a website that brings the binge-friendly browsing of streaming apps to online courses, helping learners discover, start and finish courses with less friction.',
    tags: ['Website', 'EdTech', 'Product Design'],
    role: 'Product Designer',
    platform: 'Responsive website',
    tools: ['Figma', 'FigJam'],
    sections: [
      {
        heading: 'The challenge',
        body: [
          'Many online learning platforms overwhelm new learners with dense catalogues, long course descriptions and unclear next steps. People sign up with good intentions, browse for a while, and leave without starting anything.',
          'The goal for LearnFlix was to make discovering and continuing learning as easy and inviting as choosing something to watch.',
        ],
      },
      {
        heading: 'Goals',
        body: ['The design focused on a few clear outcomes:'],
        bullets: [
          'Help learners find a relevant course within their first visit.',
          'Make it obvious how to resume a course where they left off.',
          'Present course information in short, scannable chunks.',
          'Build a consistent, reusable UI that scales across pages and screen sizes.',
        ],
      },
      {
        heading: 'The solution',
        body: [
          'LearnFlix borrows familiar patterns from streaming platforms — a featured hero, horizontally browsable category rows and a prominent “Continue learning” row — and adapts them for education.',
          'Course pages lead with what matters most: what you’ll learn, how long it takes and a single clear call to action. Supporting detail such as curriculum and instructor information sits below, available without getting in the way.',
        ],
        bullets: [
          'Category rows for quick, visual discovery.',
          '“Continue learning” progress row on the home screen.',
          'Scannable course pages with a single primary action.',
          'A component library with consistent type, colour and spacing tokens.',
        ],
      },
    ],
    process: [
      { title: 'Discover', description: 'Studied existing learning and streaming platforms and gathered learner pain points.' },
      { title: 'Define', description: 'Framed the core problems, user goals and success criteria for the product.' },
      { title: 'Ideate', description: 'Mapped user flows and information architecture, then sketched low-fidelity wireframes.' },
      { title: 'Design', description: 'Built high-fidelity, responsive screens on top of a reusable component system.' },
      { title: 'Validate', description: 'Prototyped key flows in Figma and iterated on feedback.' },
    ],
    learnings: [
      'Familiar patterns lower the learning curve — borrowing from streaming apps made the product feel instantly usable.',
      'Designing the component system early kept dozens of screens consistent and sped up iteration.',
      'Short, scannable content beats long descriptions when people are deciding what to start.',
    ],
  },
]
