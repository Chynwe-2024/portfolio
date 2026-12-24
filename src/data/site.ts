/** Site-wide copy for the home page, nav and footer. Text is taken verbatim from Figma. */

export const profile = {
  name: 'Chinwendu Adiole',
  fullName: 'Chinwendu Patience Adiole',
  email: 'chinwenduadiole@gmail.com',
  location: 'Lagos, Nigeria',
  linkedin: { label: 'linkedin.com/in/chinwe-adiole', href: 'https://www.linkedin.com/in/chinwe-adiole' },
  instagram: { label: '@chynwelucy', href: 'https://www.instagram.com/chynwelucy' },
}

/**
 * Email buttons open a Gmail compose window addressed to the profile email, in a new tab.
 * A plain mailto: link does nothing visible on computers without an email app set up.
 */
export const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`

/** Home page sections, in page order. `id` is the section's anchor. */
export const navItems = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Process', id: 'process' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'contact' },
] as const

export const hero = {
  index: ['( UI/UX Designer — 2026 )', 'Based in Lagos, Nigeria', 'Open to full-time & freelance'],
  intro:
    'I’m Chinwendu Patience Adiole, a UI/UX designer who transforms ideas into intuitive, engaging and thoughtfully crafted digital experiences.',
  disciplines: ['UX research', 'Product design', 'UI & design systems', 'Website design'],
}

export const about = {
  lead: 'I combine user-centred thinking, functional design and visual creativity to create meaningful experiences across digital products and platforms.',
  rest: ' I enjoy exploring different industries, tackling design challenges and finding better ways to make technology work for people.',
  facts: [
    { value: '05', label: 'Products designed end-to-end' },
    { value: '05', label: 'Industries — fintech, edtech, food, property, fashion' },
    { value: '03', label: 'Platforms — web, mobile apps & dashboards' },
  ],
}

export const work = {
  intro:
    'Five products across fintech, edtech, food, construction and fashion — each taken from discovery to high-fidelity, multi-platform UI. Hover a project, click to open the case study.',
}

export const processSteps = [
  {
    title: 'Discover',
    text: 'Stakeholder interviews, user research and competitor audits to understand goals, audience and constraints.',
    illustration: '/images/home/process-1.svg',
  },
  {
    title: 'Define',
    text: 'Journeys, information architecture and success metrics — so every screen has a job to do.',
    illustration: '/images/home/process-2.svg',
  },
  {
    title: 'Design & test',
    text: 'Wireframes to high-fidelity prototypes and reusable design systems, refined through usability rounds.',
    illustration: '/images/home/process-3.svg',
  },
  {
    title: 'Deliver',
    text: 'Developer-ready files, specs, prototypes and QA support so what ships matches what was designed.',
    illustration: '/images/home/process-4.svg',
  },
]

export const services = {
  intro:
    'I partner with teams and businesses to turn ideas, challenges and opportunities into thoughtful digital products and experiences.',
  items: [
    {
      title: 'Product & UX design',
      text: 'Intuitive digital experiences shaped by user needs, clear flows and thoughtful interactions.',
      image: '/images/home/service-1.webp',
    },
    {
      title: 'UI & design systems',
      text: 'Distinctive interfaces built with consistent components, design tokens and scalable systems.',
      image: '/images/home/service-2.webp',
    },
    {
      title: 'Website design',
      text: 'Responsive websites with clear messaging, intuitive navigation and engaging visual design.',
      image: '/images/home/service-3.webp',
    },
  ],
}

export const contactOptions = [
  { label: 'Email', title: 'Send me an email', detail: profile.email, href: emailHref },
  { label: 'LinkedIn', title: 'Connect on LinkedIn', detail: profile.linkedin.label, href: profile.linkedin.href },
  { label: 'Instagram', title: 'Follow on Instagram', detail: profile.instagram.label, href: profile.instagram.href },
]
