import type { CaseStudy } from '../../types/caseStudy'
import { projectSummary } from './projects'

// Source: Figma FHfIDGooYoPTiU40KGf14g, frame 232:214 (“Case Study — Fundex”). Copy is verbatim.

export const fundex: CaseStudy = {
  ...projectSummary('fundex'),
  valueProp:
    'A mobile banking app that makes every naira traceable — with real-time transfer status, fees shown upfront and a clear recovery path whenever something goes wrong.',
  hero: {
    image: {
      src: '/images/fundex/hero.webp',
      alt: 'Five Fundex phone screens in a row: onboarding, sign-up, the home balance, the transfer amount with fees, and a delivered transfer status',
      width: 1440,
      height: 676,
    },
    background: '#172b4d',
  },
  snapshot: {
    projectType: 'Fintech · Mobile banking',
    role: 'UI/UX Designer — end-to-end',
    platform: 'Mobile app (iOS & Android)',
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
      title: 'Trust breaks in the uncertain moments.',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              title: 'The challenge',
              text: 'Digital banking is now the default for everyday payments, but trust breaks at the uncertain moments: a transfer stuck on “pending” with no explanation, a fee revealed only after the money has left, an airtime purchase that fails silently, or a support chat where you must repeat your story every time.',
            },
            {
              title: 'The opportunity',
              text: 'Design a banking experience where users always know three things: where their money is, what it costs, and what happens next — so confidence is built in the moments that usually destroy it.',
            },
          ],
        },
        {
          type: 'cards',
          variant: 'soft',
          items: [
            {
              title: 'Where is my money?',
              text: 'Status disappears after “Send”. Users refresh, screenshot and call support to find out whether a transfer landed.',
            },
            {
              title: 'What did it cost?',
              text: 'Fees and limits often appear late in the flow, so users feel tricked even when the charge is small.',
            },
            {
              title: 'What if it fails?',
              text: 'Failed bills and delayed purchases rarely explain what happened or when a refund will arrive.',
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
          text: 'Understand where trust breaks in everyday money tasks, and which moments — onboarding, transfers, bills, savings, support — need the most clarity.',
        },
        {
          type: 'cards',
          label: 'Working assumptions that shaped the design',
          variant: 'white',
          items: [
            {
              title: 'Uncertainty hurts more than friction',
              text: 'Users tolerate an extra step if it explains itself, but abandon when they can’t see what’s happening.',
            },
            {
              title: 'Onboarding is a trust contract',
              text: 'Identity checks, PIN and biometrics feel safe when each step says why it’s needed and what comes next.',
            },
            {
              title: 'Support should remember',
              text: 'Users expect a ticket to carry its own history so they never re-explain an issue.',
            },
          ],
        },
      ],
    },
    {
      number: '05',
      label: 'Defining the solution',
      title: 'From insight to direction.',
      blocks: [
        {
          type: 'quote',
          label: 'How might we…',
          text: '“How might we help everyday Nigerians move, pay and save money confidently, while removing the uncertainty around status, fees and failures?”',
        },
        {
          type: 'cards',
          label: 'Design goals',
          variant: 'navy',
          items: [
            { title: 'Visible status', text: 'Show real-time progress for every transfer, payment and purchase.' },
            { title: 'Honest costs', text: 'Present fees, limits and totals before the user confirms — never after.' },
            { title: 'Recoverable errors', text: 'Give every failure a reason, a next step and a timeline.' },
          ],
        },
        {
          type: 'flows',
          label: 'Information architecture & key flows',
          flows: [
            {
              name: 'Onboarding',
              steps: ['Splash', 'Welcome', 'Create account', 'Verify phone', 'Verify identity', 'Face check', 'Create PIN', 'Biometrics', 'Account ready'],
            },
            { name: 'Send money', steps: ['Home', 'Recipient', 'Amount & fees', 'Confirm with PIN', 'Transfer status'] },
            { name: 'Bills', steps: ['Bills & airtime', 'Buy data / electricity', 'Purchase delayed → refund'] },
            { name: 'Support', steps: ['Support hub', 'Report an issue', 'Ticket timeline', 'Live chat'] },
          ],
        },
      ],
    },
    {
      number: '06',
      label: 'Exploration',
      title: 'Behaviour before polish.',
      blocks: [
        {
          type: 'text',
          text: 'Before visual polish, every screen was designed in three states — inactive, active and error. Defining behaviour first meant buttons, validation and feedback were decided in the design, not left to guesswork during build. Below, one form moves from empty, to ready, to recovering from a mistake.',
        },
        {
          type: 'gallery',
          items: [
            {
              image: {
                src: '/images/fundex/states-inactive.webp',
                alt: 'Fundex “Create your account” form with empty fields and a greyed-out Continue button',
                width: 300,
                height: 675,
              },
              caption: 'Inactive — the primary action stays disabled until required fields are valid.',
            },
            {
              image: {
                src: '/images/fundex/states-active.webp',
                alt: 'The same “Create your account” form filled in, password rules ticked and the Continue button enabled',
                width: 300,
                height: 675,
              },
              caption: 'Active — inputs filled, the button enables, progress shows step 1 of 4.',
            },
            {
              image: {
                src: '/images/fundex/states-error.webp',
                alt: '“Enter the code” screen with a wrong six-digit code outlined in red and the message “That code isn’t right. 2 tries left.”',
                width: 300,
                height: 675,
              },
              caption: 'Error — a wrong code is explained inline with a clear way to resend.',
            },
          ],
        },
      ],
    },
    {
      number: '07',
      label: 'Visual design & design system',
      title: 'Calm, legible, built to scale.',
      tone: 'navy',
      blocks: [
        {
          type: 'text',
          text: 'A deep teal (#174C4F) signals trust and stability, a warm cream ground softens a financial context, and near-black ink keeps text crisp. Urbanist gives balances and amounts a bold, tabular presence. Status always pairs an icon with a word, so meaning never depends on colour alone. An 8-pt grid, 24 px screen margins and 48 px minimum touch targets keep every screen consistent and easy to use one-handed.',
        },
        {
          type: 'image',
          image: {
            src: '/images/fundex/design-system.webp',
            alt: 'Fundex design system sheet: colour swatches (Deep Teal, Cream, Surface, Teal Tint, Ink, Muted), status chips pairing icons with words, the Urbanist type scale, spacing and radius rules, and components including primary and secondary buttons, an input, a banner and a list row',
            width: 1200,
            height: 844,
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
          title: 'Transfers with real-time status and clear fees',
          notes: [
            {
              label: 'The user problem',
              text: 'Users lose confidence the moment money leaves their account without a visible outcome.',
            },
            {
              label: 'Design approach',
              text: 'Sending is split into recipient, amount and confirmation steps, with the fee, total and arrival time shown on the amount screen.',
            },
            {
              label: 'Key decision',
              text: 'Confirmation happens in a bottom sheet with PIN, so the user reviews the full summary at the exact moment of commitment.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Users see a live status screen after sending — no guessing, no screenshots to support.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/fundex/transfer-home.webp',
                alt: 'Fundex home screen greeting Adaeze with a ₦248,560 balance card, quick actions to add money, send and pay bills, and recent transactions',
                width: 276,
                height: 607,
              },
              caption: 'Home — balance and quick actions',
            },
            {
              image: {
                src: '/images/fundex/transfer-amount-fees.webp',
                alt: '“How much?” screen sending ₦25,000 to a GTBank recipient, with a fee breakdown showing the ₦25 transfer fee, no hidden charges and the total debited',
                width: 276,
                height: 607,
              },
              caption: 'Amount & fees',
            },
            {
              image: {
                src: '/images/fundex/transfer-confirm-pin.webp',
                alt: '“Confirm transfer” bottom sheet summarising amount, fee, total and expected arrival above a four-digit PIN entry and a fingerprint option',
                width: 276,
                height: 607,
              },
              caption: 'Confirm with PIN',
            },
            {
              image: {
                src: '/images/fundex/transfer-status.webp',
                alt: 'Transfer status screen showing ₦25,000 delivered in 12 seconds, with a live tracking timeline from wallet debit to NIBSS to GTBank',
                width: 276,
                height: 607,
              },
              caption: 'Real-time status',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 02',
          title: 'Bills and airtime with no silent failures',
          notes: [
            {
              label: 'The user problem',
              text: 'Failed airtime, data and electricity purchases often vanish without explanation.',
            },
            {
              label: 'Design approach',
              text: 'Saved billers make repeat payments quick, and every purchase ends in an explicit success, pending or delayed state.',
            },
            {
              label: 'Key decision',
              text: 'A dedicated “Purchase delayed” screen explains what happened, confirms the money is safe and states when a refund will arrive.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Even when a provider fails, the user knows the status of their money and what to expect.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/fundex/bills-airtime.webp',
                alt: '“Pay bills” screen with a search bar, a grid of bill categories, live provider status for Airtel, MTN, Glo and IKEDC, and saved billers',
                width: 300,
                height: 654,
              },
              caption: 'Bills & airtime',
            },
            {
              image: {
                src: '/images/fundex/bills-buy-data.webp',
                alt: '“Airtime & data” screen with MTN selected, a warning that MTN data is slow right now, and a grid of data plans with 10GB for ₦3,500 selected',
                width: 300,
                height: 654,
              },
              caption: 'Buy data',
            },
            {
              image: {
                src: '/images/fundex/bills-purchase-delayed.webp',
                alt: '“Purchase status” screen for MTN 10GB, waiting for MTN to confirm, with a step timeline and a refund guarantee banner',
                width: 300,
                height: 654,
              },
              caption: 'Purchase delayed',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 03',
          title: 'Savings, insights and support you can verify',
          notes: [
            {
              label: 'The user problem',
              text: 'Savings interest feels abstract, and support conversations start from zero every time.',
            },
            {
              label: 'Design approach',
              text: 'Savings plans show interest earned and maturity dates; spend insights group activity into categories; tickets keep a visible timeline.',
            },
            {
              label: 'Key decision',
              text: 'Support issues become tickets with a timeline the user can follow, so the history travels with the problem instead of the person.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Users can check growth, understand spending and follow an issue to resolution without repeating themselves.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/fundex/savings.webp',
                alt: 'Savings screen showing ₦420,000 total saved with interest this month, flexible and fixed plan options, and a Rent fund plan with its progress',
                width: 300,
                height: 654,
              },
              caption: 'Savings',
            },
            {
              image: {
                src: '/images/fundex/spend-insights.webp',
                alt: 'Insights screen with ₦86,400 spent in October, a monthly spending bar chart, an over-budget alert and spending grouped by category',
                width: 300,
                height: 654,
              },
              caption: 'Spend insights',
            },
            {
              image: {
                src: '/images/fundex/ticket-timeline.webp',
                alt: 'Support ticket for a failed DStv payment with a progress tracker, an assigned case owner and a dated timeline of updates',
                width: 300,
                height: 654,
              },
              caption: 'Ticket timeline',
            },
          ],
        },
      ],
    },
    {
      number: '09',
      label: 'More screens',
      title: 'More flows, designed end to end.',
      tone: 'soft',
      blocks: [
        {
          type: 'text',
          text: 'Beyond the core journeys, the app covers notifications, fixed savings, account security and recovery, help and support, and clear error states for log-in.',
        },
        {
          type: 'image',
          image: {
            src: '/images/fundex/more-screens.webp',
            alt: 'Six more Fundex screens on a white panel, each captioned: Notifications, Create fixed savings, Security & recovery, Support hub, Log-in error and Splash',
            width: 1360,
            height: 1549,
          },
          panel: false,
        },
      ],
    },
    {
      number: '10',
      label: 'Interaction & prototyping',
      title: 'How it behaves, not only how it looks.',
      blocks: [
        {
          type: 'text',
          text: 'The onboarding prototype links every step, including inactive, active and error states. Progress is shown as “step x of 4”, keypads respond to input, and the final screen hands the user straight into their dashboard.',
        },
        {
          type: 'button',
          label: 'Open the interactive prototype in Figma',
          href: 'https://www.figma.com/proto/FHfIDGooYoPTiU40KGf14g/LearnFlix-%E2%80%94-Website---Product-Design?node-id=175-230&t=LKrzMS73R6L1pzyt-1&scaling=min-zoom&content-scaling=fixed&page-id=175%3A98&starting-point-node-id=175%3A103',
        },
        {
          type: 'gallery',
          items: [
            {
              image: {
                src: '/images/fundex/prototype-welcome.webp',
                alt: '“Let’s get you in” welcome screen with a portrait photo, a Create my account button and phone or email log-in options',
                width: 211,
                height: 473,
              },
              caption: '1. Welcome',
            },
            {
              image: {
                src: '/images/fundex/prototype-verify-phone.webp',
                alt: '“Enter the code” screen with a six-digit code entered, a resend timer and a number keypad, at step 2 of 4',
                width: 211,
                height: 473,
              },
              caption: '2. Verify phone',
            },
            {
              image: {
                src: '/images/fundex/prototype-face-check.webp',
                alt: '“Quick face check” screen on teal with a face outline, 0% progress and tips for good lighting',
                width: 211,
                height: 473,
              },
              caption: '3. Face check',
            },
            {
              image: {
                src: '/images/fundex/prototype-confirm-pin.webp',
                alt: '“Confirm your PIN” screen with four filled dots, a “PINs match” message and a keypad',
                width: 211,
                height: 473,
              },
              caption: '4. Confirm PIN',
            },
            {
              image: {
                src: '/images/fundex/prototype-account-ready.webp',
                alt: '“You’re all set, Adaeze” screen showing the new account number, bank and name, account tier limits and a Go to my dashboard button',
                width: 211,
                height: 473,
              },
              caption: '5. Account ready',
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
          text: 'Task-based sessions on three journeys will show whether the design works for real users — measuring completion, hesitation and errors on each step.',
        },
        // Figma labels these cards “Task 01/02/03”; the cards block numbers them 01/02/03.
        {
          type: 'cards',
          label: 'Planned test tasks',
          variant: 'soft',
          items: [
            {
              title: 'Send money',
              text: 'Can users state the fee and total before confirming, and find the transfer’s status afterwards?',
            },
            {
              title: 'Recover from a delayed purchase',
              text: 'Do users understand that their money is safe and when the refund will arrive?',
            },
            {
              title: 'Report an issue',
              text: 'Can users raise a ticket and follow its timeline without contacting support again?',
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
              title: 'Fewer “where is my money?” contacts',
              text: 'Real-time status and delayed-purchase explanations should reduce avoidable support requests.',
            },
            {
              title: 'Higher completion in onboarding',
              text: 'Clear, explained identity steps should reduce drop-off during sign-up and verification.',
            },
            {
              title: 'More confident transfers',
              text: 'Showing fees and totals before confirmation should reduce disputes and repeat transfers.',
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
          text: 'Designing the error, delayed and recovery states first changed the whole product. Once those moments were clear, the happy paths became simpler. Next, I would validate the fee and status copy with real users, run an accessibility audit on contrast and touch targets, and test performance on low-bandwidth connections, where status feedback matters most.',
        },
      ],
    },
  ],
}
