import type { CaseStudy } from '../../types/caseStudy'
import { projectSummary } from './projects'

// Source: Figma FHfIDGooYoPTiU40KGf14g, frame 254:214 (“Case Study — Chopwell”). Copy is verbatim.

export const chopwell: CaseStudy = {
  ...projectSummary('chopwell'),
  valueProp:
    'Food discovery and delivery for Lagos — find restaurants and bukas by craving, see exactly what’s on the plate and what it costs, then order and track it hot to your door.',
  hero: {
    image: {
      src: '/images/chopwell/hero.webp',
      alt: 'Chopwell homepage in a browser window: a red hero reading “Taste the difference, delivered.” with a location and dish search bar and Find food button, ratings and delivery stats, and a plate of jollof rice, grilled chicken and plantain with “Mallam Suya”, “Your order is on the way” and “FREE delivery on your first order” tags',
      width: 1252,
      height: 847,
    },
    background: '#dceaf2',
  },
  snapshot: {
    projectType: 'Food delivery · Marketplace',
    role: 'UI/UX Designer — end-to-end',
    platform: 'Responsive website',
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
      title: 'Ordering local food shouldn’t be a gamble.',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              title: 'The challenge',
              text: 'Ordering local food online in Lagos is often a gamble. Menus are vague, photos don’t match the plate, portions and prices are unclear, and local bukas are under-represented next to fast-food chains. Once an order is placed, customers rarely know when it will actually arrive.',
            },
            {
              title: 'The opportunity',
              text: 'Build a delivery experience that celebrates Nigerian food — showing the real plate, the real price and the real delivery time — so choosing and ordering feel as reliable as walking into a favourite spot.',
            },
          ],
        },
        {
          type: 'cards',
          variant: 'soft',
          items: [
            {
              title: '“What will I actually get?”',
              text: 'Generic images and vague descriptions make it hard to know portion and quality.',
            },
            {
              title: 'Location confusion',
              text: 'Availability and delivery fees change by area, but this is often revealed late.',
            },
            {
              title: 'Waiting in the dark',
              text: 'After ordering, customers have little visibility into preparation and delivery.',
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
          text: 'Understand how people in Lagos decide what and where to eat, what information makes a dish feel trustworthy online, and what reassures them while they wait.',
        },
        {
          type: 'cards',
          label: 'Working assumptions that shaped the design',
          variant: 'white',
          items: [
            {
              title: 'The plate sells the meal',
              text: 'Real, appetising food photos with price and portion drive decisions more than restaurant names.',
            },
            {
              title: 'Location comes first',
              text: 'Setting the delivery area upfront avoids disappointment about availability and fees.',
            },
            {
              title: 'Social proof matters',
              text: 'Ratings, prep time and delivery fee on every card help people choose quickly.',
            },
          ],
        },
      ],
    },
    {
      number: '05',
      label: 'Defining the solution',
      title: 'Food first, location first, honest delivery.',
      blocks: [
        {
          type: 'quote',
          label: 'How might we…',
          text: '“How might we help people in Lagos discover and order local food they can trust, while making price, portion and delivery time clear before they commit?”',
        },
        {
          type: 'cards',
          label: 'Design goals',
          variant: 'navy',
          items: [
            {
              title: 'Show the plate',
              text: 'Food-first cards with real imagery, price, prep time and ratings.',
            },
            {
              title: 'Location-first discovery',
              text: 'Set the delivery area once and see only what can reach you.',
            },
            {
              title: 'Transparent delivery',
              text: 'Clear fees upfront and live order tracking after checkout.',
            },
          ],
        },
        {
          type: 'flows',
          label: 'Information architecture & key flows',
          flows: [
            {
              name: 'Discover',
              steps: ['Homepage', 'Explore food', 'Restaurant directory', 'Restaurant details', 'Food details'],
            },
            {
              name: 'Order',
              steps: [
                'Sign up',
                'Verify phone',
                'Delivery address',
                'Cart drawer',
                'Checkout',
                'Payment',
                'Processing',
                'Order confirmed',
                'Live tracking',
                'Delivered & rate',
              ],
            },
            { name: 'Business', steps: ['Offers', 'Partner with us'] },
          ],
        },
      ],
    },
    {
      number: '06',
      label: 'Exploration',
      title: 'Components before pages.',
      blocks: [
        {
          type: 'text',
          text: 'Chopwell was built component-first. Before composing pages, the core pieces — buttons, eyebrows, badges, category tiles, food and restaurant cards, navbar, search and footer — were designed with their variants and states. Every page and flow was then assembled from the same building blocks, which kept seven pages and a ten-step ordering flow consistent.',
        },
        // In Figma the button sheet sits on a white card inside the panel; the sheet image is used on its own.
        {
          type: 'gallery',
          columns: 1,
          items: [
            {
              image: {
                src: '/images/chopwell/navbar.webp',
                alt: 'Chopwell navbar component: the logo, Home, Explore Food, Restaurants, Offers and Partner with us links, a Lekki Phase 1 location selector, a cart with a badge and a red Sign in button',
                width: 1100,
                height: 149,
              },
              caption: 'Navbar — location selector, cart and sign-in always within reach.',
            },
            {
              image: {
                src: '/images/chopwell/button-sheet.webp',
                alt: 'Button sheet on a cream background showing “Order now” buttons in red, amber, white, red outline and dark variants, each in a large and a small size',
                width: 860,
                height: 287,
              },
              caption: 'Buttons — primary, secondary, ghost and icon variants with their states.',
            },
          ],
        },
      ],
    },
    {
      number: '07',
      label: 'Visual design & design system',
      title: 'Warm, appetising and unmistakably local.',
      tone: 'navy',
      blocks: [
        {
          type: 'text',
          text: 'A rich red carries appetite and energy, amber highlights offers and key moments, and a warm cream background makes food photography glow. Bold, rounded type feels friendly and confident. All colours are stored as tokens, so brand, states and surfaces stay consistent across every component.',
        },
        {
          type: 'image',
          image: {
            src: '/images/chopwell/palette.webp',
            alt: 'Colour palette of six swatches: Red 700 brand #B3121D, Red 600 action #C8202B, Amber 500 highlight #F5A524, Red 100 tint #FBE3DF, Cream 50 surface #FFF8EE and Ink 900 text #1F1412',
            width: 1360,
            height: 167,
          },
          panel: false,
        },
        {
          type: 'image',
          image: {
            src: '/images/chopwell/icons.webp',
            alt: 'Icon set on a cream card: three rows of line icons including search, bag, user, location pin, star, clock, rider, heart, arrows, filters, plus, minus, check, shield, tag, flame, leaf, phone, social logos, delivery truck, card, chat, map, share, mail, a steaming bowl and an app store logo',
            width: 1084,
            height: 345,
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
          title: 'Location-first discovery by craving',
          notes: [
            {
              label: 'The user problem',
              text: 'Customers find a dish they want, only to learn it doesn’t deliver to them.',
            },
            {
              label: 'Design approach',
              text: 'The delivery area is set in the hero search from the start; “Explore by craving” tabs and the Explore Food page let people browse by what they feel like eating.',
            },
            {
              label: 'Key decision',
              text: 'Search combines location and query in one bar, so every result is already something that can reach the customer.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Customers browse only what’s available to them, by area and by craving.',
            },
          ],
          // The homepage mockup shows the same screen as the hero, so the hero export is reused.
          gallery: [
            {
              image: {
                src: '/images/chopwell/hero.webp',
                alt: 'Chopwell homepage hero “Taste the difference, delivered.” with a combined location and dish search bar, a Find food button and a plate of jollof rice and chicken',
                width: 1252,
                height: 847,
              },
              caption: 'Homepage — hero with location and search',
            },
            {
              image: {
                src: '/images/chopwell/explore-by-craving.webp',
                alt: '“What are you craving today?” section with category tabs from Nigerian Classics to Drinks & Desserts and dish cards for Party Jollof & Chicken, Ofada Rice & Ayamase, Fried Rice & Turkey and Catfish Pepper Soup with ratings, delivery times and prices',
                width: 604,
                height: 450,
              },
              caption: 'Explore by craving',
            },
            {
              image: {
                src: '/images/chopwell/explore-food.webp',
                alt: 'Explore food page with a search bar for Lekki Phase 1, category chips, a filters sidebar for sort, price, rating, delivery time and dietary needs, a grid of 48 dishes with prices, a lunch rush offer banner and the footer',
                width: 604,
                height: 1258,
              },
              caption: 'Explore Food — full page',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 02',
          title: 'Restaurants and dishes you can trust',
          notes: [
            {
              label: 'The user problem',
              text: 'Choosing between unfamiliar restaurants, bukas and dishes feels risky.',
            },
            {
              label: 'Design approach',
              text: 'Restaurant cards show cuisine, price level, rating, delivery time, fee and distance; restaurant and food pages show the real plate, portions and reviews.',
            },
            {
              label: 'Key decision',
              text: 'Delivery fee and time appear on every card before the customer opens a restaurant, so there are no surprises at checkout.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Customers choose with confidence and know the cost and wait before they commit.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/chopwell/popular-restaurants.webp',
                alt: '“Popular near you” section with filter chips and three restaurant cards — The Yellow Chilli, Chow Mein Deport and Mallam Suya Spot — each showing opening hours, cuisine, rating, delivery time, fee and distance',
                width: 604,
                height: 374,
              },
              caption: 'Popular restaurants — The Yellow Chilli, Chow Mein Deport, Mallam Suya Spot',
            },
            {
              image: {
                src: '/images/chopwell/restaurant-directory.webp',
                alt: '“Restaurants near you” directory listing 86 restaurants with filters, cuisine tiles and a grid of restaurant cards with ratings, delivery fees and distances, followed by a “Own a restaurant? Grow with Chopwell.” banner',
                width: 604,
                height: 1229,
              },
              caption: 'Restaurant directory — full page',
            },
            {
              image: {
                src: '/images/chopwell/restaurant-details.webp',
                alt: 'The Yellow Chilli restaurant page with a cover photo, verified badge, delivery time, minimum order and fees, a menu of popular dishes and rice dishes, an order summary with a Go to checkout button, opening hours, a map and ratings and reviews',
                width: 604,
                height: 1354,
              },
              caption: 'Restaurant details — The Yellow Chilli',
            },
            {
              image: {
                src: '/images/chopwell/food-details.webp',
                alt: 'Party Jollof & Chicken dish page with a large food photo, “What’s on the plate” ingredients, price, portion, protein and side options, special instructions, an Add to order button and “Pairs well with” suggestions',
                width: 604,
                height: 1402,
              },
              caption: 'Food details',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 03',
          title: 'Checkout, payment and live tracking',
          notes: [
            {
              label: 'The user problem',
              text: 'After paying, customers rarely know when — or whether — their food will arrive.',
            },
            {
              label: 'Design approach',
              text: 'A short checkout and payment step, a clear processing state, an order confirmation and a live tracking map that follows the order to the door.',
            },
            {
              label: 'Key decision',
              text: 'Order confirmed shows that the restaurant has accepted and started cooking, so reassurance begins the moment payment succeeds.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Customers always know where their order is, from payment to delivery.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/chopwell/checkout.webp',
                alt: 'Checkout page with a step indicator, delivery details, payment method options (card, bank transfer, USSD, Chopwell wallet), rider tip choices and an order summary totalling ₦13,250 with a Continue to payment button',
                width: 604,
                height: 497,
              },
              caption: 'Checkout',
            },
            {
              image: {
                src: '/images/chopwell/payment.webp',
                alt: '“Pay ₦13,250” payment page with card, bank transfer, USSD and wallet tabs, a red Chopwell card preview, card number, expiry and CVV fields, a Pay securely button and the order summary',
                width: 604,
                height: 497,
              },
              caption: 'Payment',
            },
            {
              image: {
                src: '/images/chopwell/order-confirmed.webp',
                alt: '“Order confirmed!” screen with confetti: The Yellow Chilli has accepted order #CW-2481, arriving by 1:25pm in 30–40 min, ₦13,250 paid, with Track my order and View receipt buttons',
                width: 604,
                height: 497,
              },
              caption: 'Order confirmed',
            },
            {
              image: {
                src: '/images/chopwell/live-tracking.webp',
                alt: 'Live tracking page with a map showing the rider’s route 12 minutes away, an “On the way” status timeline, rider Tunde Bakare with chat and call buttons, and a “Rider has arrived — confirm delivery” button',
                width: 604,
                height: 497,
              },
              caption: 'Live tracking',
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
          text: 'The remaining website pages in full, followed by the rest of the ordering flow and key homepage sections.',
        },
        // Exported as whole panels (254:606, 254:636) to stay within the Figma call budget.
        {
          type: 'image',
          image: {
            src: '/images/chopwell/website-full-pages.webp',
            alt: 'White panel titled “Website — full pages” showing three full-length Chopwell pages in browser windows, captioned Homepage, Offers and Partner with us',
            width: 1360,
            height: 2187,
          },
          panel: false,
        },
        {
          type: 'image',
          image: {
            src: '/images/chopwell/ordering-flow-screens.webp',
            alt: 'White panel titled “Ordering flow and homepage sections” showing seven screens in browser windows, captioned Sign up, Verify phone, Delivery address, Processing payment, Delivered & rate, How it works and Hot offers',
            width: 1360,
            height: 2081,
          },
          panel: false,
        },
      ],
    },
    {
      number: '10',
      label: 'Interaction & prototyping',
      title: 'From craving to doorstep.',
      blocks: [
        {
          type: 'text',
          text: 'The prototype connects discovery to delivery: choose a dish, add to cart, sign up with phone verification, confirm the delivery address, pay, then follow the order on a live tracking map. The cart opens as a drawer over the page, so customers can keep browsing while reviewing their order.',
        },
        {
          type: 'button',
          label: 'Open the interactive prototype in Figma',
          href: 'https://www.figma.com/proto/FHfIDGooYoPTiU40KGf14g/LearnFlix-%E2%80%94-Website---Product-Design?node-id=240-1037&t=rtqcC06qb9vhLHek-1&scaling=min-zoom&content-scaling=fixed&page-id=151%3A8230&starting-point-node-id=240%3A1037&show-proto-sidebar=1',
        },
        {
          type: 'gallery',
          columns: 2,
          items: [
            {
              image: {
                src: '/images/chopwell/cart-drawer.webp',
                alt: '“Your order” cart drawer confirming Party Jollof & Chicken was added, with quantity steppers for two items, “Complete your meal” suggestions, subtotal and fees, a Checkout · ₦13,650 button and a Keep browsing button',
                width: 330,
                height: 771,
              },
              caption: '1. Cart drawer — opens over the page',
            },
            {
              image: {
                src: '/images/chopwell/delivery-address.webp',
                alt: '“Where should we deliver?” step with a map and a “Deliver here” pin, an address search with suggestions, apartment and landmark fields, Home, Work and Other labels, rider instructions and a Save address & start ordering button',
                width: 862,
                height: 680,
              },
              caption: '2. Delivery address — confirmed before payment',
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
          text: 'Task-based sessions with Lagos food lovers will show whether they can find, choose and order a dish confidently — and stay reassured while they wait.',
        },
        // Figma labels these cards “Task 01/02/03”; the cards block numbers them 01/02/03.
        {
          type: 'cards',
          label: 'Planned test tasks',
          variant: 'soft',
          items: [
            {
              title: 'Find a dish nearby',
              text: 'Can customers find something they want in their area within a minute?',
            },
            {
              title: 'Understand the total',
              text: 'Do customers know the full cost, including delivery, before checkout?',
            },
            {
              title: 'Wait with confidence',
              text: 'Does live tracking answer “where is my food?” without a phone call?',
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
              title: 'Faster decisions',
              text: 'Food-first cards with price and prep time should shorten time from browsing to ordering.',
            },
            {
              title: 'Fewer surprises at checkout',
              text: 'Location-first discovery and upfront fees should reduce abandoned carts.',
            },
            {
              title: 'More visibility for bukas',
              text: 'Equal, appetising presentation should help local vendors compete with chains.',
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
          text: 'Working component-first made Chopwell fast to build and easy to keep consistent, and food imagery turned out to be part of the interface, not decoration. Next, I would test the ordering flow with real customers in different Lagos areas, design the mobile app experience in full, and explore vendor-side tools for managing menus and orders.',
        },
      ],
    },
  ],
}
