import type { CaseStudy } from '../../types/caseStudy'
import { projectSummary } from './projects'

// Source: Figma FHfIDGooYoPTiU40KGf14g, frame 236:214 (“Case Study — Maison”).

export const maison: CaseStudy = {
  ...projectSummary('maison'),
  valueProp:
    'A website and client portal for a Nigerian design-and-build firm — taking clients from a quote request to signing, paying and tracking their construction project in one place.',
  hero: {
    image: {
      src: '/images/maison/hero.webp',
      alt: 'Maison Construct client portal in a browser window beside the same portal on a phone: the “Welcome back, Adaeze” dashboard shows 42% overall progress, the next milestone MEP rough-in, ₦11.5m paid to date, a milestone timeline, a week 7 site update with photos, upcoming events and messages from the project manager',
      width: 1440,
      height: 959,
    },
    background: '#dceaf2',
  },
  snapshot: {
    projectType: 'Construction · Website + portal',
    role: 'UI/UX Designer — end-to-end',
    platform: 'Desktop + mobile web',
    tools: [
      { name: 'Figma', logo: '/images/tools/figma.webp' },
      { name: 'FigJam', logo: '/images/tools/figjam.webp' },
      { name: 'Miro', logo: '/images/tools/miro.webp' },
      { name: 'Google Docs', logo: '/images/tools/google-docs.webp' },
      { name: 'VS Code', logo: '/images/tools/vs-code.webp' },
      { name: 'GitHub', logo: '/images/tools/github.webp' },
    ],
  },
  sections: [
    {
      number: '03',
      label: 'The challenge',
      title: 'Construction runs on calls, paper and trust.',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              title: 'The challenge',
              text: 'For most clients, commissioning a building or renovation means phone calls, paper quotes and repeated site visits just to know what’s happening. Costs feel opaque, deposits feel risky, and progress is hard to verify. On the company side, enquiries arrive incomplete and project updates live in spreadsheets and chats.',
            },
            {
              title: 'The opportunity',
              text: 'Give Maison a credible public website plus a client portal where every stage — quote, site visit, agreement, payment and progress — is visible, documented and easy to act on, on desktop or phone.',
            },
          ],
        },
        {
          type: 'cards',
          variant: 'soft',
          items: [
            {
              title: 'Opaque costs',
              text: 'Clients struggle to understand quotes, payment stages and what they’re paying for.',
            },
            {
              title: 'No visibility',
              text: 'Progress updates depend on calls and visits rather than a shared record.',
            },
            {
              title: 'Messy enquiries',
              text: 'Unstructured requests make it hard for the team to scope and respond quickly.',
            },
          ],
        },
      ],
    },
    {
      number: '04',
      label: 'Research & discovery',
      title: 'What I needed to learn.',
      tone: 'soft',
      blocks: [
        {
          type: 'text',
          label: 'Research objective',
          size: 'lead',
          text: 'Understand what makes clients trust a construction company before and during a project, and what information the team needs upfront to respond to an enquiry well.',
        },
        {
          type: 'cards',
          label: 'Working assumptions that shaped the design',
          variant: 'white',
          items: [
            {
              title: 'Proof beats promises',
              text: 'Past projects, clear services and visible reviews build trust before the first call.',
            },
            {
              title: 'Structure improves quotes',
              text: 'A guided request that captures service, details, location and budget leads to faster, more accurate quotes.',
            },
            {
              title: 'Transparency reduces anxiety',
              text: 'Seeing milestones, payments and documents in one place reduces disputes and check-in calls.',
            },
          ],
        },
      ],
    },
    {
      number: '05',
      label: 'Defining the solution',
      title: 'From first enquiry to handover.',
      blocks: [
        {
          type: 'quote',
          label: 'How might we…',
          text: '“How might we help homeowners and businesses commission construction with confidence, while giving Maison’s team one place to manage quotes and projects?”',
        },
        {
          type: 'cards',
          label: 'Design goals',
          variant: 'navy',
          items: [
            {
              title: 'Earn trust early',
              text: 'A website that proves capability with services, projects and clear calls to action.',
            },
            {
              title: 'Guide every request',
              text: 'A short, step-by-step quote flow that captures what the team needs.',
            },
            {
              title: 'Make progress visible',
              text: 'A client portal for agreements, payments, documents and live tracking.',
            },
          ],
        },
        {
          type: 'flows',
          label: 'Information architecture & key flows',
          flows: [
            {
              name: 'Website',
              steps: ['Home', 'About', 'Services', 'Service detail', 'Projects', 'Project detail', 'Contact'],
            },
            {
              name: 'A · Account',
              steps: ['Sign up', 'Verify phone', 'Log in', 'Forgot / reset password'],
            },
            {
              name: 'B · Quote',
              steps: ['Service', 'Project details', 'Location & budget', 'Review & submit', 'Submitted'],
            },
            {
              name: 'C · Client portal',
              steps: [
                'Dashboard',
                'Book site visit',
                'Quote detail',
                'Sign agreement',
                'Pay deposit',
                'Payment successful',
                'Project tracker',
                'Documents',
                'Payments',
                'Messages',
                'Handover & warranty',
              ],
            },
            {
              name: 'D · Staff admin',
              steps: ['Overview', 'Enquiries & quotes', 'Projects', 'Clients'],
            },
          ],
        },
      ],
    },
    {
      number: '06',
      label: 'Exploration',
      title: 'Designed for the site, not only the office.',
      blocks: [
        {
          type: 'text',
          text: 'Clients often check on their project from a building site, so every key flow was designed for both desktop and mobile. On desktop, the quote request keeps a summary in view; on mobile, the same step stacks into one focused column with a sticky action, so nothing important is lost on a small screen.',
        },
        // Figma shows the desktop and mobile figures side by side in one panel (236:447); split into two
        // galleries here so the phone isn't stretched to the width of the desktop screen.
        {
          type: 'gallery',
          columns: 1,
          items: [
            {
              image: {
                src: '/images/maison/exploration-desktop-quote-step-1.webp',
                alt: 'Desktop quote request, step 1 of 4: a progress bar (Service, Project details, Location & budget, Review), the question “What would you like us to help with?” with four service cards — Building & Construction, Renovation & Remodelling (selected), Civil Works and Design & Planning — and a “Your request” summary panel on the right',
                width: 884,
                height: 629,
              },
              caption: 'Desktop — quote step 1 with a progress indicator.',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          items: [
            {
              image: {
                src: '/images/maison/exploration-mobile-quote-step-1.webp',
                alt: 'The same quote step on a phone: “Request a quote 1/4” with a segmented progress bar, “What can we help with?” and the four services stacked as full-width options, Renovation & Remodelling selected',
                width: 300,
                height: 675,
              },
              caption: 'Mobile — the same step in one focused column.',
            },
          ],
        },
      ],
    },
    {
      number: '07',
      label: 'Visual design & design system',
      title: 'Solid, warm and professional.',
      tone: 'navy',
      blocks: [
        {
          type: 'text',
          text: 'A deep teal communicates stability and expertise, warm orange marks the actions that move a project forward, and plenty of neutral space keeps information-heavy portal screens calm. Photography of real buildings carries the website, while the portal relies on clear cards, status chips and progress bars defined in one design system.',
        },
        {
          type: 'image',
          image: {
            src: '/images/maison/design-system.webp',
            alt: 'Maison Construct Design System v1.0 sheet: teal, amber, ink, surface and feedback colour tokens; a Roboto type scale from “Built Right, Built to Last” display down to captions and mobile sizes; an 8-point spacing scale; desktop, tablet and mobile grids; primary, secondary, inverse, teal and link buttons; form fields in default, focus and error states; project, service, testimonial, stat, process and team cards; desktop and mobile navigation; a line icon set; border radius and elevation tokens; and a table of responsive behaviour per breakpoint',
            width: 640,
            height: 3914,
          },
          panel: false,
        },
      ],
    },
    {
      number: '08',
      label: 'Final design & key features',
      title: 'The experience, feature by feature.',
      blocks: [
        {
          type: 'feature',
          eyebrow: 'Feature 01',
          title: 'A guided quote request',
          notes: [
            {
              label: 'The user problem',
              text: 'Open-ended enquiry forms produce incomplete requests and slow responses.',
            },
            {
              label: 'Design approach',
              text: 'A five-step flow: choose a service, describe the project, add location and budget, review, then submit — with progress always visible.',
            },
            {
              label: 'Key decision',
              text: 'A review step before submission lets clients check every detail, reducing back-and-forth and incorrect quotes.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Clients submit complete requests confidently, and the team receives what it needs to quote quickly.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/maison/quote-project-details.webp',
                alt: 'Quote step 2 “Tell us about the property”: property type chips, checkboxes for the work included (kitchen refit, bathrooms, extension, electrical rewiring), floor area, floors and occupancy, a project description and uploaded photos and floor plan, with the request summary on the right',
                width: 604,
                height: 575,
              },
              caption: 'Quote — project details',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/quote-location-budget.webp',
                alt: 'Quote step 3 “Where is the site, and what’s your budget?”: site address, state and LGA, budget range cards with ₦25m – ₦50m selected, preferred start and finish dates, best times for a site visit and a title-documents checkbox',
                width: 604,
                height: 437,
              },
              caption: 'Quote — location & budget',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/quote-review-submit.webp',
                alt: 'Quote step 4 “Review your request”: editable summary cards for service, project details, location, budget and timeline and contact details, a consent checkbox and a Submit request button, beside a teal “What happens next” panel',
                width: 604,
                height: 545,
              },
              caption: 'Quote — review & submit',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/quote-submitted.webp',
                alt: 'Confirmation “Request received, Adaeze” with reference MC-Q-24817, a five-step timeline from request received to work starts, buttons to book a site visit or go to the dashboard, and “While you wait” links',
                width: 604,
                height: 430,
              },
              caption: 'Quote — submitted',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 02',
          title: 'Agreement and deposit in one place',
          notes: [
            {
              label: 'The user problem',
              text: 'Signing contracts and paying deposits outside a shared system feels risky.',
            },
            {
              label: 'Design approach',
              text: 'Clients review the quote breakdown, sign the agreement digitally and pay the deposit inside the portal — on desktop or phone.',
            },
            {
              label: 'Key decision',
              text: 'The quote detail shows every line item and payment stage before signing, so clients agree to something they understand.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Clients move from quote to a signed, paid project without paperwork or uncertainty.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/maison/quote-detail.webp',
                alt: 'Portal quote MC-Q-24817: a teal summary bar with the ₦38,485,000 contract sum, 22-week programme, start date and 12-month warranty, an expandable bill of quantities, a four-stage payment schedule and a note from the project manager, with Download PDF, Request changes and Accept & sign buttons',
                width: 604,
                height: 445,
              },
              caption: 'Quote detail',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/sign-agreement.webp',
                alt: '“Sign your construction agreement”: the agreement PDF in a viewer on the left and, on the right, an agreement summary, a drawn signature, full legal name, an agree-to-all-pages checkbox and a Sign & continue to payment button',
                width: 604,
                height: 490,
              },
              caption: 'Sign agreement',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/pay-deposit.webp',
                alt: '“Pay your mobilisation deposit”: card, bank transfer and USSD options, card details form and a Pay ₦11,545,500 button beside a summary of the Okafor Residence project and the amount due today',
                width: 604,
                height: 430,
              },
              caption: 'Pay deposit',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/payment-successful.webp',
                alt: '“Payment received” confirmation with the amount, reference, method and date, a kick-off meeting added to the calendar, and buttons to download the receipt or go to the project',
                width: 604,
                height: 430,
              },
              caption: 'Payment successful',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          items: [
            {
              image: {
                src: '/images/maison/mobile-pay-deposit.webp',
                alt: 'Pay deposit on a phone: the ₦11,545,500 milestone amount in a teal banner, card, bank transfer and USSD payment options and the card number, expiry and CVV fields',
                width: 300,
                height: 654,
              },
              caption: 'Mobile — pay deposit',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 03',
          title: 'Live project tracking and documents',
          notes: [
            {
              label: 'The user problem',
              text: 'Clients rely on calls and visits to know how their project is progressing.',
            },
            {
              label: 'Design approach',
              text: 'An active-project dashboard summarises status; the tracker shows milestones; documents, payments and messages keep everything together.',
            },
            {
              label: 'Key decision',
              text: 'The tracker is organised by construction milestones rather than dates, matching how clients think about their building.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Clients can check progress, payments and paperwork at any time — from the office or the site.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/maison/active-project-dashboard.webp',
                alt: 'Active project dashboard “Welcome back, Adaeze”: 42% overall progress, next milestone MEP rough-in, ₦11.5m paid to date and the next payment due, a milestone timeline, the week 7 site update with photos, coming-up events and messages',
                width: 604,
                height: 495,
              },
              caption: 'Active project dashboard',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/project-tracker.webp',
                alt: 'My project page for Okafor Residence: a site photo header with 42% complete, tabs for overview, timeline, site updates, team and variations, weekly site updates with photos, a milestone timeline and the site team',
                width: 604,
                height: 569,
              },
              caption: 'Project tracker',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/documents.webp',
                alt: 'Project documents: filter tabs for contracts, drawings, permits, invoices and reports above a table of signed agreements, quotes, receipts, drawings, permits and site reports with category, author, date, size and download buttons',
                width: 604,
                height: 430,
              },
              caption: 'Documents',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/payments.webp',
                alt: 'Payments: contract value, paid to date and outstanding totals, a table of four payment milestones with status chips (paid, due, pending) and a Pay now button, a saved card and bank transfer details',
                width: 604,
                height: 446,
              },
              caption: 'Payments',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          items: [
            {
              image: {
                src: '/images/maison/mobile-dashboard.webp',
                alt: 'Mobile home screen: “Welcome back, Adaeze”, a 42% complete progress card, the next payment due with a Pay button, the week 7 site update with photos and coming-up events',
                width: 300,
                height: 654,
              },
              caption: 'Mobile — dashboard',
            },
            {
              image: {
                src: '/images/maison/mobile-tracker.webp',
                alt: 'Mobile My project screen: an Okafor Residence photo header with progress, tabs for updates, timeline and team, and weekly site updates with photos',
                width: 300,
                height: 654,
              },
              caption: 'Mobile — tracker',
            },
            {
              image: {
                src: '/images/maison/mobile-messages.webp',
                alt: 'Mobile message thread with project manager Funmilayo Adebayo: tile sample photos, a question about pickup and the client’s reply choosing the matt grey',
                width: 300,
                height: 654,
              },
              caption: 'Mobile — messages',
            },
          ],
        },
      ],
    },
    {
      number: '09',
      label: 'More screens',
      title: 'Every section, in full.',
      tone: 'soft',
      blocks: [
        {
          type: 'text',
          text: 'The public website page by page in full, then account, portal and staff screens, and more of the mobile experience.',
        },
        {
          type: 'gallery',
          label: 'Website — full pages',
          columns: 3,
          items: [
            {
              image: {
                src: '/images/maison/website-home.webp',
                alt: 'Full-length home page: the “Maison — Built Right, Built to Last” hero with a modern house, client logos, an about teaser, four services, featured projects, the build process, key stats, testimonials, a “Have a site or an idea?” call to action and the footer',
                width: 389,
                height: 1467,
              },
              caption: 'Home',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/website-about.webp',
                alt: 'Full-length about page: “Built on our word since 2009” with the founder’s portrait, the company story and timeline, mission, vision and values, key numbers, the leadership team, certifications and a call to action',
                width: 389,
                height: 1223,
              },
              caption: 'About',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/website-services.webp',
                alt: 'Full-length services page: “Everything your build needs, under one roof” followed by sections for building & construction, renovation & remodelling, civil works and design & planning, a “What you get with every contract” band and a call to action',
                width: 389,
                height: 1337,
              },
              caption: 'Services',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/website-projects.webp',
                alt: 'Full-length projects page: “240+ projects, built and documented” with counts by sector, a featured Brightwater Residential Estate card, category filters and a grid of nine project photos with pagination',
                width: 389,
                height: 986,
              },
              caption: 'Projects',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/website-project-detail-brightwater.webp',
                alt: 'Full-length project detail for Brightwater Residential Estate, Phase 1: an aerial photo with client, location, value and duration, the overview, challenge and approach, key numbers, a site-to-handover photo gallery, a client quote and more residential projects',
                width: 389,
                height: 1219,
              },
              caption: 'Project detail — Brightwater',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/website-contact.webp',
                alt: 'Contact page: “Let’s talk about your project” with an enquiry form, office addresses, phone, email and opening hours, and a map of the Lagos head office',
                width: 389,
                height: 574,
              },
              caption: 'Contact',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'gallery',
          label: 'Account, portal and staff admin',
          columns: 2,
          items: [
            {
              image: {
                src: '/images/maison/log-in.webp',
                alt: 'Log in page: a “Welcome back” photo panel listing portal benefits beside an email and password form with Google sign-in and a staff portal link',
                width: 604,
                height: 378,
              },
              caption: 'Log in',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/sign-up.webp',
                alt: 'Sign up page: a “Your build, in one place” panel beside a client account form with account type chips, name, email, phone and password with a strength meter',
                width: 604,
                height: 411,
              },
              caption: 'Sign up',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/dashboard-new-client.webp',
                alt: 'New-client dashboard “Good morning, Adaeze”: a journey tracker from request submitted to kick-off, the renovation request under review, the assigned project manager, a site-visit checklist and recent activity',
                width: 604,
                height: 495,
              },
              caption: 'Dashboard — new client',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/book-site-visit.webp',
                alt: '“Book your free site visit”: a December 2026 calendar with available time slots beside a visit summary, access notes and a Confirm visit button',
                width: 604,
                height: 430,
              },
              caption: 'Book a site visit',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/staff-clients.webp',
                alt: 'Staff clients list: 142 clients filtered by type, with each client’s type, project count, lifetime value, last activity and status',
                width: 604,
                height: 430,
              },
              caption: 'Staff — clients',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/maison/staff-overview.webp',
                alt: 'Staff overview “Good morning, Funmilayo”: new leads, quotes awaiting approval, active projects and collections, a sales pipeline chart, today’s schedule and projects needing attention',
                width: 604,
                height: 430,
              },
              caption: 'Staff — overview',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'gallery',
          label: 'Mobile',
          columns: 3,
          items: [
            {
              image: {
                src: '/images/maison/mobile-sign-up.webp',
                alt: 'Mobile sign up: a “Your build, in one place” header above the create-account form with account type chips, name, email, phone and password',
                width: 300,
                height: 654,
              },
              caption: 'Sign up',
            },
            {
              image: {
                src: '/images/maison/mobile-notifications.webp',
                alt: 'Mobile notifications: two unread items for a new site update and a payment due, followed by a message, an inspection passed, a quote accepted and a site visit confirmed',
                width: 300,
                height: 654,
              },
              caption: 'Notifications',
            },
            {
              image: {
                src: '/images/maison/mobile-handover-warranty.webp',
                alt: 'Mobile handover screen: “Welcome home, Adaeze.” over a photo of the finished house, an active 12-month warranty with time left, a Report a defect button and downloadable as-built drawings, certificates and manuals',
                width: 300,
                height: 654,
              },
              caption: 'Handover & warranty',
            },
          ],
        },
      ],
    },
    {
      number: '10',
      label: 'Interaction & prototyping',
      title: 'A quote request in your pocket.',
      blocks: [
        {
          type: 'text',
          text: 'The prototype covers four flows across desktop and mobile — account, quote request, client portal and staff admin — plus overlays such as the mobile menu, a site-film video and an enquiry-sent confirmation. Below, the mobile journey from the homepage to a submitted quote.',
        },
        {
          type: 'button',
          label: 'Open the interactive prototype in Figma',
          href: 'https://www.figma.com/proto/FHfIDGooYoPTiU40KGf14g/LearnFlix-%E2%80%94-Website---Product-Design?node-id=183-5242&t=wRxBwM6EWHordqK4-1&scaling=min-zoom&content-scaling=fixed&page-id=183%3A4323&starting-point-node-id=183%3A18490&show-proto-sidebar=1',
        },
        {
          type: 'gallery',
          columns: 4,
          items: [
            {
              image: {
                src: '/images/maison/prototype-1-mobile-home.webp',
                alt: 'Mobile home page: the Maison Construct header with a Quote button and menu, the “Maison — Built Right, Built to Last” hero on teal with Request a Quote and View Projects buttons, and a photo of a modern house',
                width: 270,
                height: 594,
              },
              caption: '1. Mobile home',
            },
            {
              image: {
                src: '/images/maison/prototype-2-menu-overlay.webp',
                alt: 'Mobile menu overlay listing Home, About, Services, Projects and Contact, with Request a Quote and Client login buttons, phone number and email',
                width: 270,
                height: 594,
              },
              caption: '2. Menu overlay',
            },
            {
              image: {
                src: '/images/maison/prototype-3-review-submit.webp',
                alt: 'Mobile quote step 4 of 4 “Review & submit”: editable summaries of service, project, site, budget and timeline and contact details, with a consent checkbox',
                width: 270,
                height: 594,
              },
              caption: '3. Review & submit',
            },
            {
              image: {
                src: '/images/maison/prototype-4-submitted.webp',
                alt: 'Mobile confirmation “Request received” with reference MC-Q-24817, next steps from request received to sign & pay deposit, and buttons to book a site visit or go to the dashboard',
                width: 270,
                height: 594,
              },
              caption: '4. Submitted',
            },
          ],
        },
      ],
    },
    {
      number: '11',
      label: 'Validation plan',
      title: 'How I’d validate it.',
      blocks: [
        {
          type: 'text',
          text: 'Task-based sessions with prospective clients will show whether they can request a quote, understand its costs and follow their project without calling the team.',
        },
        {
          type: 'cards',
          label: 'Planned test tasks',
          variant: 'soft',
          items: [
            {
              title: 'Request a quote',
              text: 'Can a prospective client submit a complete quote request without help?',
            },
            {
              title: 'Understand a quote',
              text: 'Can clients explain the payment stages before signing the agreement?',
            },
            {
              title: 'Check progress',
              text: 'Can clients find their project’s latest status in under a minute?',
            },
          ],
        },
      ],
    },
    {
      number: '12',
      label: 'Outcomes & impact',
      title: 'What success should look like.',
      tone: 'navy',
      blocks: [
        {
          type: 'cards',
          label: 'Intended impact',
          variant: 'outline',
          items: [
            {
              title: 'Better-quality enquiries',
              text: 'Structured quote requests should reduce follow-up questions and speed up quoting.',
            },
            {
              title: 'Fewer check-in calls',
              text: 'Live tracking and documents should reduce the need for status calls and visits.',
            },
            {
              title: 'Faster commitment',
              text: 'Clear quotes, e-signing and online deposits should shorten the time from quote to project start.',
            },
          ],
        },
      ],
    },
    {
      number: '13',
      label: 'Reflection & learnings',
      title: 'What I’d carry forward.',
      blocks: [
        {
          type: 'text',
          size: 'lead',
          text: 'Maison taught me to design for two audiences at once — clients who need reassurance and a team that needs structure. Organising the portal around construction milestones made it feel natural to clients. Next, I would deepen the staff admin, add notifications for milestone updates, and test the payment flow with real clients.',
        },
      ],
    },
  ],
}
