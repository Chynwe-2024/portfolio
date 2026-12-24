import type { CaseStudy } from '../../types/caseStudy'
import { projectSummary } from './projects'

// Source: Figma FHfIDGooYoPTiU40KGf14g, frame 234:214 (“Case Study — LearnFlix”). Copy is verbatim.

export const learnflix: CaseStudy = {
  ...projectSummary('learnflix'),
  valueProp:
    'A live-learning platform where professionals, students and citizens join live events, catch up on replays, book verified mentors and earn certificates — with dedicated tools for creators, mentors and admins.',
  hero: {
    image: {
      src: '/images/learnflix/hero.webp',
      alt: 'LearnFlix home page in a browser window: the headline “Where knowledge goes live.” with Start learning and Watch what’s live buttons, portraits of learners with “Ask me anything!” and “Certificate earned” tags, and a “Live & up next” rail listing a live policy dialogue and upcoming sessions',
      width: 1252,
      height: 845,
    },
    background: '#dceaf2',
  },
  snapshot: {
    projectType: 'Edtech · Live learning',
    role: 'UI/UX Designer — end-to-end',
    platform: 'Responsive website + web app',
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
      title: 'Learning is scattered across too many tools.',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              title: 'The challenge',
              text: 'Professional learning is fragmented. Live sessions happen on one tool, recordings live somewhere else, mentorship is arranged over messages, and certificates are hard to verify. Creators juggle several platforms to host, sell and analyse, while administrators have little oversight of content quality or user safety.',
            },
            {
              title: 'The opportunity',
              text: 'Bring live events, on-demand replays, mentorship and certified courses into one platform — with a front door that answers “what can I learn right now?” and purpose-built workspaces for everyone who runs it.',
            },
          ],
        },
        {
          type: 'cards',
          variant: 'soft',
          items: [
            {
              title: 'Learners miss what matters',
              text: 'Live sessions are easy to miss and replays are hard to find later.',
            },
            {
              title: 'Mentorship lacks trust',
              text: 'It’s hard to know who is qualified, available and worth booking.',
            },
            {
              title: 'Operators lack control',
              text: 'Creators, mentors and admins work across disconnected tools.',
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
          text: 'Understand what helps learners decide what to watch or join, what makes a mentor feel credible, and what each operating role needs to do their job in one place.',
        },
        {
          type: 'cards',
          label: 'Working assumptions that shaped the design',
          variant: 'white',
          items: [
            {
              title: '“Live now” drives attention',
              text: 'Learners decide in seconds based on what’s happening now and what’s up next.',
            },
            {
              title: 'Credibility needs signals',
              text: 'Verification badges, ratings, availability and outcomes make mentors and certificates believable.',
            },
            {
              title: 'Roles need their own space',
              text: 'Learners, creators, mentors and admins need different dashboards that share one design language.',
            },
          ],
        },
      ],
    },
    {
      number: '05',
      label: 'Defining the solution',
      title: 'One platform, four roles.',
      blocks: [
        {
          type: 'quote',
          label: 'How might we…',
          text: '“How might we help professionals learn from experts live and on demand, while giving creators, mentors and admins the tools to run it all in one place?”',
        },
        {
          type: 'cards',
          label: 'Design goals',
          variant: 'navy',
          items: [
            {
              title: 'Live as the front door',
              text: 'Make what’s live and up next the first thing every learner sees.',
            },
            {
              title: 'Trust by design',
              text: 'Verified mentors, transparent ratings and shareable certificates.',
            },
            {
              title: 'One system, four roles',
              text: 'A shared component library powering learner, creator, mentor and admin experiences.',
            },
          ],
        },
        {
          type: 'flows',
          label: 'Information architecture & key flows',
          flows: [
            { name: 'Website', steps: ['Home', 'Live & on-demand', 'Mentorship', 'Courses', 'Governance hub'] },
            { name: 'Onboarding', steps: ['Sign up', 'Sign in', 'Choose interests', 'Dashboard'] },
            {
              name: 'Learner',
              steps: ['Dashboard', 'Watch / live room', 'Mentor profile', 'Booking confirmed', 'Course', 'Lesson & quiz', 'Certificate'],
            },
            {
              name: 'Creator & mentor',
              steps: ['Schedule live event', 'Live studio', 'Event analytics', 'Course builder', 'Mentor dashboard'],
            },
            { name: 'Admin', steps: ['Overview', 'Users & roles', 'Content approval', 'Moderation', 'Audit trail'] },
          ],
        },
      ],
    },
    {
      number: '06',
      label: 'Exploration',
      title: 'Personalise from the first minute.',
      blocks: [
        {
          type: 'text',
          text: 'A key structural decision was to ask learners for their interests immediately after sign-up. Instead of landing on an empty, generic dashboard, the first session is personalised — the live events, mentors and courses shown are relevant from day one. The trade-off is one extra step, so it was kept skippable and visual.',
        },
        {
          type: 'gallery',
          columns: 2,
          items: [
            {
              image: {
                src: '/images/learnflix/sign-up.webp',
                alt: '“Create your account” page with Google and LinkedIn sign-in, name, email and password fields, a choice of learner, creator, mentor or organisation, and a photo panel reading “Join 28,000 learners in 14 countries”',
                width: 604,
                height: 470,
              },
              caption: 'Sign up — short form with social sign-in options.',
            },
            {
              image: {
                src: '/images/learnflix/choose-interests.webp',
                alt: '“What do you want to learn, Adaeze?” step 2 of 2: topic chips such as Data & analytics, Product management and Fintech, a choice of main goal, a skip link and a Continue to my dashboard button',
                width: 604,
                height: 470,
              },
              caption: 'Choose interests — feeds the first dashboard.',
            },
          ],
        },
      ],
    },
    {
      number: '07',
      label: 'Visual design & design system',
      title: 'Warm, credible and easy to scan.',
      tone: 'navy',
      blocks: [
        {
          type: 'text',
          text: 'Warm neutrals, a confident navy and friendly accents (yellow, coral, sage) keep a dense, content-heavy product approachable. A bold display face gives the brand presence, while a clean sans keeps schedules, prices and progress easy to scan. Foundations — colour, type, spacing and core components — were defined first and reused across all four role-based apps.',
        },
        {
          type: 'image',
          image: {
            src: '/images/learnflix/design-system.webp',
            alt: 'LearnFlix “Design foundations” sheet: colour swatches from Midnight Navy and Warm White to Electric Orange, Golden Yellow, Muted Teal, Lilac and Signal Red; Bricolage Grotesque and DM Sans type scale; components such as buttons, tags, the LIVE badge, toggles, inputs and a progress bar; and image direction with warm portraits and live-event photography',
            width: 1100,
            height: 2179,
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
          title: 'Live & up next as the front door',
          notes: [
            {
              label: 'The user problem',
              text: 'Learners miss live sessions and struggle to decide what to join.',
            },
            {
              label: 'Design approach',
              text: 'The homepage and dashboard lead with a “Live & up next” rail, clear live badges and one-tap reminders.',
            },
            {
              label: 'Key decision',
              text: 'The live room keeps chat, Q&A and session details beside the video, so learners participate without leaving the stream.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Learners can see what’s happening now, set reminders for what’s next and join with confidence.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/learnflix/homepage-live-up-next.webp',
                alt: 'LearnFlix homepage hero “Where knowledge goes live.” above a “Live & up next” rail with a live session and two upcoming sessions with reminder bells',
                width: 604,
                height: 443,
              },
              caption: 'Homepage — live & up next',
            },
            {
              image: {
                src: '/images/learnflix/live-event-room.webp',
                alt: 'Live event room for “Policy Dialogue: Youth & the Digital Economy” with the stream, reactions and captions controls, an agenda and speakers, and a chat, Q&A and poll panel beside the video',
                width: 604,
                height: 587,
              },
              caption: 'Live event room',
            },
            {
              image: {
                src: '/images/learnflix/learner-dashboard.webp',
                alt: 'Learner dashboard greeting “Good afternoon, Adaeze” with a course in progress, the next mentor session, a live-now card, recommended videos, course progress, upcoming events and suggested mentors',
                width: 604,
                height: 609,
              },
              caption: 'Learner dashboard',
            },
            {
              image: {
                src: '/images/learnflix/watch-replay.webp',
                alt: 'Library replay page for “SQL for Analysts: Joins Made Simple” with the video player, instructor details, an up-next list, a book-a-mentor prompt and comments',
                width: 604,
                height: 666,
              },
              caption: 'Watch a replay',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 02',
          title: 'Mentorship you can trust',
          notes: [
            {
              label: 'The user problem',
              text: 'Booking a mentor feels risky without proof of expertise and availability.',
            },
            {
              label: 'Design approach',
              text: 'Mentor profiles combine verification, reviews, focus areas and real-time availability with a direct booking flow.',
            },
            {
              label: 'Key decision',
              text: 'Booking ends on a confirmation screen with date, time and joining details — the learner always knows what was agreed.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Learners can compare mentors, book a session in a few steps and arrive prepared.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/learnflix/mentor-profile.webp',
                alt: 'Mentor profile for Amara Okafor with a verified badge, rating and sessions count, focus areas, experience and reviews, beside a booking panel with session type, duration, a December calendar and time slots',
                width: 604,
                height: 560,
              },
              caption: 'Mentor profile',
            },
            {
              image: {
                src: '/images/learnflix/booking-confirmed.webp',
                alt: '“Request sent to Amara” confirmation dialog over the mentor profile, listing the date and time, the encrypted video call room and the request status, with Add to calendar and Go to dashboard buttons',
                width: 604,
                height: 560,
              },
              caption: 'Booking confirmed',
            },
            {
              image: {
                src: '/images/learnflix/mentor-session.webp',
                alt: 'One-to-one mentor video session “Career Clinic” with the mentor on screen, the learner in a picture-in-picture, shared notes and files, chat and call controls with an End session button',
                width: 604,
                height: 470,
              },
              caption: 'Mentor session',
            },
            {
              image: {
                src: '/images/learnflix/mentor-dashboard.webp',
                alt: 'Mentor dashboard “Welcome back, Tunde” with stats for mentees, sessions, rating and goals, a weekly session calendar, booking requests to approve or decline, the next session and mentee progress',
                width: 604,
                height: 608,
              },
              caption: 'Mentor dashboard',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 03',
          title: 'Learn, prove and get certified',
          notes: [
            {
              label: 'The user problem',
              text: 'Online courses rarely show progress or produce credentials people trust.',
            },
            {
              label: 'Design approach',
              text: 'Courses show structure and progress; lessons pair video with quizzes; completion produces a shareable certificate.',
            },
            {
              label: 'Key decision',
              text: 'Quizzes sit inside the lesson page rather than a separate area, so checking understanding feels like part of learning, not an exam.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Learners track progress, validate knowledge and leave with a verifiable certificate.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/learnflix/course-detail.webp',
                alt: 'Course page for “Data Storytelling for Decision Makers” with a preview video, instructor, rating, ₦25,000 price and Enrol now button, what you’ll learn, the module curriculum and what the course includes',
                width: 604,
                height: 630,
              },
              caption: 'Course detail',
            },
            {
              image: {
                src: '/images/learnflix/lesson-quiz.webp',
                alt: 'Lesson page with the course content list beside a final assessment question asking which chart works best, with one answer selected, a hint and Previous, Flag for review and Submit buttons',
                width: 604,
                height: 497,
              },
              caption: 'Lesson & quiz',
            },
            {
              image: {
                src: '/images/learnflix/certificate.webp',
                alt: 'Certificate page congratulating Adaeze on passing with 90%, showing her certificate of completion with a verification ID and buttons to share on LinkedIn, download a PDF or copy the verification link',
                width: 604,
                height: 497,
              },
              caption: 'Certificate',
            },
            {
              image: {
                src: '/images/learnflix/my-learning.webp',
                alt: 'My learning page with courses in progress, hours learned, certificates and learning streak, a list of courses with progress bars and Continue buttons, and recent certificates',
                width: 604,
                height: 542,
              },
              caption: 'My learning',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 04',
          title: 'Tools for creators and admins',
          notes: [
            {
              label: 'The user problem',
              text: 'Running live education across disconnected tools is slow and error-prone.',
            },
            {
              label: 'Design approach',
              text: 'Role-based workspaces: scheduling, a live studio and analytics for creators, a course builder for instructors, and overview and moderation tools for admins.',
            },
            {
              label: 'Key decision',
              text: 'Every workspace reuses the same components and layout patterns, so moving between roles feels familiar and the system stays maintainable.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Operators can schedule, run, measure and moderate learning from one platform.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/learnflix/creator-live-studio.webp',
                alt: 'Creator live studio streaming “Fintech Forward” on air, with viewer, peak and chat stats under the video, a moderation queue and audience Q&A panel, and an End stream button',
                width: 604,
                height: 497,
              },
              caption: 'Creator live studio — Go live',
            },
            {
              image: {
                src: '/images/learnflix/event-analytics.webp',
                alt: 'Event analytics for “Fintech Forward: Regulation, Trust & Growth” with total views, peak concurrent viewers, average watch time and engagement rate, a concurrent-viewers chart, an engagement mix donut, audience by city and audience segments',
                width: 604,
                height: 611,
              },
              caption: 'Event analytics',
            },
            {
              image: {
                src: '/images/learnflix/course-builder.webp',
                alt: 'Course builder for “Metrics That Matter” with details, curriculum, pricing and publish steps, modules of lessons and quizzes, a course card preview, completion and certificate settings and a quality checklist',
                width: 604,
                height: 552,
              },
              caption: 'Course builder',
            },
            {
              image: {
                src: '/images/learnflix/admin-overview.webp',
                alt: 'Admin console platform overview with registered users, monthly active users, hours watched and revenue, a daily active users chart, items needing attention, recent admin activity and content mix',
                width: 604,
                height: 589,
              },
              caption: 'Admin overview',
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
          text: 'The public website, shown page by page in full, followed by more product screens from the learner, creator and admin apps.',
        },
        // Exported as whole panels (234:685, 234:731) to stay within the Figma call budget.
        {
          type: 'image',
          image: {
            src: '/images/learnflix/website-full-pages.webp',
            alt: 'White panel titled “Website — full pages” showing five full-length LearnFlix pages in browser windows, each captioned: Home, Live & on-demand, Mentorship, Courses and Governance hub',
            width: 1360,
            height: 2282,
          },
          panel: false,
        },
        {
          type: 'image',
          image: {
            src: '/images/learnflix/product-screens.webp',
            alt: 'White panel titled “Product screens” showing five app screens in browser windows, each captioned: Sign in, Schedule a live event, Admin — users & roles, Admin — moderation and Admin — audit trail',
            width: 1360,
            height: 1760,
          },
          panel: false,
        },
      ],
    },
    {
      number: '10',
      label: 'Interaction & prototyping',
      title: 'A complete learner journey, linked end to end.',
      blocks: [
        {
          type: 'text',
          text: 'The prototype links the full learner journey — from discovering a live session to earning a certificate — plus category filters on Live & On-demand and Mentorship, a share overlay on videos and an analytics export state for admins.',
        },
        {
          type: 'button',
          label: 'Open the interactive prototype in Figma',
          href: 'https://www.figma.com/proto/FHfIDGooYoPTiU40KGf14g/LearnFlix-%E2%80%94-Website---Product-Design?node-id=9-3&t=u66zRnWzN7bBz3sq-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A3&starting-point-node-id=9%3A3&show-proto-sidebar=1',
        },
        // These four mockups are identical in Figma to the Feature 01/03 mockups, so the same exports are reused.
        {
          type: 'gallery',
          columns: 2,
          items: [
            {
              image: {
                src: '/images/learnflix/learner-dashboard.webp',
                alt: 'Learner dashboard greeting “Good afternoon, Adaeze” with a course in progress, the next mentor session, a live-now card and recommendations',
                width: 604,
                height: 609,
              },
              caption: '1. Dashboard',
            },
            {
              image: {
                src: '/images/learnflix/course-detail.webp',
                alt: 'Course page for “Data Storytelling for Decision Makers” with a preview video, price, Enrol now button and module curriculum',
                width: 604,
                height: 630,
              },
              caption: '2. Course',
            },
            {
              image: {
                src: '/images/learnflix/lesson-quiz.webp',
                alt: 'Lesson page with a final assessment question about choosing the right chart, one answer selected and a Submit button',
                width: 604,
                height: 497,
              },
              caption: '3. Lesson & quiz',
            },
            {
              image: {
                src: '/images/learnflix/certificate.webp',
                alt: 'Certificate of completion for Adaeze Nwankwo with share on LinkedIn, download PDF and copy verification link buttons',
                width: 604,
                height: 497,
              },
              caption: '4. Certificate',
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
          text: 'Task-based sessions with first-time learners, mentors and creators will show whether each role can complete its core job without help.',
        },
        // Figma labels these cards “Task 01/02/03”; the cards block numbers them 01/02/03.
        {
          type: 'cards',
          label: 'Planned test tasks',
          variant: 'soft',
          items: [
            {
              title: 'Join a live session',
              text: 'Can a first-time learner find and join a live session within a minute?',
            },
            {
              title: 'Book a mentor',
              text: 'Can learners compare mentors and confirm a booking without help?',
            },
            {
              title: 'Publish an event',
              text: 'Can a creator schedule and publish a live event unaided?',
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
              title: 'More live attendance',
              text: 'A clear “live & up next” front door and reminders should increase sessions joined live.',
            },
            {
              title: 'Faster mentor bookings',
              text: 'Trust signals and a short booking flow should reduce time from profile to confirmed session.',
            },
            {
              title: 'Credible credentials',
              text: 'Shareable, verifiable certificates should increase course completion and sharing.',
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
          text: 'Designing for four roles taught me that a strong foundation matters more than any single screen — the shared system is what made it possible to cover learners, creators, mentors and admins consistently. Next, I would test the live room on mobile, simplify the admin analytics with real data, and validate the onboarding interests step against a version without it.',
        },
      ],
    },
  ],
}
