import type { CaseStudy } from '../../types/caseStudy'
import { projectSummary } from './projects'

// Source: Figma FHfIDGooYoPTiU40KGf14g, frame 235:214 (“Case Study — Silky”).

export const silky: CaseStudy = {
  ...projectSummary('silky'),
  valueProp:
    'A bold menswear storefront that sells business clothing through weekly drops — editorial enough to excite, simple enough to buy in a few clicks.',
  hero: {
    image: {
      src: '/images/silky/hero-storefront-home.webp',
      alt: 'Silky Hodgepodge home page: the headline “Sharp is the new loud.” with a hand-drawn circle around “Loud”, a model in the Verdant suit on a blue panel, a pinned silk tie card, and buttons to shop the catalogue or view the lookbook',
      width: 1160,
      height: 741,
    },
    background: '#dceaf2',
    frame: 'browser',
  },
  snapshot: {
    projectType: 'Fashion · E-commerce',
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
      title: 'Generic stores, uncertain fit, long checkouts.',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              title: 'The challenge',
              text: 'Many fashion stores either look interchangeable or make buying hard. For business clothing the stakes are higher: shoppers worry about fit, can’t picture an outfit together, and abandon when shipping costs or extra steps appear late in checkout.',
            },
            {
              title: 'The opportunity',
              text: 'Create a store with a strong editorial personality that still behaves like a utility — helping shoppers find the right piece, trust the fit and pay in as few steps as possible.',
            },
          ],
        },
        {
          type: 'cards',
          variant: 'soft',
          items: [
            {
              title: 'Fit uncertainty',
              text: 'Without sizing help, shoppers hesitate or buy two sizes and return one.',
            },
            {
              title: 'Hard to browse',
              text: 'Long, unfiltered catalogues make it difficult to find the right item quickly.',
            },
            {
              title: 'Checkout surprises',
              text: 'Unexpected costs and steps late in checkout cause abandonment.',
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
          text: 'Understand what gives shoppers confidence to buy business clothing online, and which steps between discovery and payment can be removed or clarified.',
        },
        {
          type: 'cards',
          label: 'Working assumptions that shaped the design',
          variant: 'white',
          items: [
            {
              title: 'Fit help removes hesitation',
              text: 'A size guide on the product page reduces the biggest reason to abandon.',
            },
            {
              title: 'Shoppers browse by need',
              text: 'Categories and search (e.g. “green suit”) match how people think about what they want.',
            },
            {
              title: 'Feedback builds confidence',
              text: 'Toasts, a mini-cart and a clear confirmation reassure shoppers after every action.',
            },
          ],
        },
      ],
    },
    {
      number: '05',
      label: 'Defining the solution',
      title: 'Brand-led, purchase-easy.',
      blocks: [
        {
          type: 'quote',
          label: 'How might we…',
          text: '“How might we help professionals buy sharp business clothing online with confidence, while keeping the brand’s bold, editorial personality?”',
        },
        {
          type: 'cards',
          label: 'Design goals',
          variant: 'navy',
          items: [
            {
              title: 'Brand first',
              text: 'Editorial art direction and confident typography that make the drop feel like an event.',
            },
            {
              title: 'Fit confidence',
              text: 'Size guidance and clear product detail at the moment of decision.',
            },
            {
              title: 'Frictionless checkout',
              text: 'Short, transparent steps from bag to confirmation.',
            },
          ],
        },
        {
          type: 'flows',
          label: 'Information architecture & key flows',
          flows: [
            {
              name: 'Browse',
              steps: ['Home', 'Catalogue', 'Category', 'Search results', 'Product detail', 'Size guide'],
            },
            {
              name: 'Buy',
              steps: ['Added to bag (mini-cart)', 'Shopping bag', 'Shipping', 'Payment', 'Order confirmation'],
            },
            {
              name: 'Account',
              steps: ['Create account', 'Sign in', 'Sign-in error', 'My account'],
            },
          ],
        },
        {
          type: 'image',
          image: {
            src: '/images/silky/user-flow-browse-to-purchase.webp',
            alt: 'User journey diagram titled “From first scroll to “order confirmed”.” in three rows of step cards: Discover & decide (landing page, catalogue, product detail, added to bag, bag), Identify — choose one (sign in, create account, guest checkout) and Pay & retain (shipping, payment, confirmation, my account), each card naming its conversion lever and linked screen, with the handwritten note “one primary action per screen”',
            width: 1248,
            height: 1223,
          },
          panel: false,
        },
      ],
    },
    {
      number: '06',
      label: 'Exploration',
      title: 'Designing the unhappy paths.',
      blocks: [
        {
          type: 'text',
          text: 'Beyond the core pages, every overlay and edge case was designed as its own frame: the mini-cart drawer, sort menu, size guide, four toast messages and the sign-in error. Designing these “in-between” moments early defined how the store responds to every action. Here, sign-in is shown next to its error state — the problem is explained inline, with a clear way to recover.',
        },
        {
          type: 'gallery',
          columns: 2,
          items: [
            {
              image: {
                src: '/images/silky/sign-in-default.webp',
                alt: 'Sign-in page with a “Welcome back.” portrait panel on the left and an empty email and password form, keep-me-signed-in option and Apple and Google sign-in buttons on the right',
                width: 604,
                height: 430,
              },
              caption: 'Sign in — default state.',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/sign-in-error.webp',
                alt: 'Sign-in page in its error state: a red banner says the email and password don’t match, the password field is outlined in red and shows how many attempts are left',
                width: 604,
                height: 430,
              },
              caption: 'Sign in — error state with inline explanation and recovery link.',
              frame: 'browser',
            },
          ],
        },
      ],
    },
    {
      number: '07',
      label: 'Visual design & design system',
      title: 'Loud type, quiet interface.',
      tone: 'navy',
      blocks: [
        {
          type: 'text',
          text: 'Big condensed headlines, an italic serif and handwritten notes give the brand its loud, editorial voice, while the interface itself stays quiet: cream backgrounds, deep green actions and a restrained grid let the clothes lead. The design system covers colour, type, buttons, product cards, form fields and overlays, so every page shares the same rhythm.',
        },
        {
          type: 'image',
          image: {
            src: '/images/silky/design-system.webp',
            alt: 'Silky Hodgepodge design system sheet “Sharp is the new loud.”: three brand principles, the colour palette anchored by Silk Green with cream, deep blue, cherry red, sky blue, butter yellow and soft pink plus contrast pairings, a type scale from Anton “DRESS LOUD” and Bodoni Moda italics to DM Sans and Caveat script, a 12-column grid with breakpoints and spacing scale, image direction photos with do’s and don’ts, and collage devices such as the highlighter loop, stylist’s note, tape and polaroid, and marquee',
            width: 820,
            height: 3327,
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
          title: 'Browse by need: catalogue, categories and search',
          notes: [
            {
              label: 'The user problem',
              text: 'Shoppers looking for a specific piece get lost in a long, unfiltered catalogue.',
            },
            {
              label: 'Design approach',
              text: 'A catalogue with filters and sorting, dedicated category pages (suits & blazers, shirts, accessories) and a search results page.',
            },
            {
              label: 'Key decision',
              text: 'Search results reuse the catalogue layout, so filtering and sorting work the same way everywhere.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Shoppers can narrow from the full range to the right item in a few clicks.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/silky/catalogue-product-listing.webp',
                alt: 'Catalogue page showing the Silky Hodgepodge product grid with filtering and sorting controls',
                width: 389,
                height: 904,
              },
              caption: 'Catalogue — product listing',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/search-results-green-suit.webp',
                alt: 'Search results for “green suit” laid out in the same grid as the catalogue, with the same filters and sorting',
                width: 389,
                height: 904,
              },
              caption: 'Search results — “green suit”',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/category-suits-blazers.webp',
                alt: 'Suits & blazers category page with its own header above a grid of tailored pieces',
                width: 389,
                height: 805,
              },
              caption: 'Category — suits & blazers',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 02',
          title: 'Product detail with fit confidence',
          notes: [
            {
              label: 'The user problem',
              text: 'Uncertainty about fit is the biggest reason to hesitate.',
            },
            {
              label: 'Design approach',
              text: 'Large imagery, clear price, colour and size selection, styling suggestions and a size guide one click away.',
            },
            {
              label: 'Key decision',
              text: 'The size guide opens as an overlay instead of a new page, so the shopper never loses their selection.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Shoppers can check fit and add to bag without leaving the product.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/silky/product-detail-verdant-suit.webp',
                alt: 'Full-length product page for The Verdant Suit with large photography, price, colour and size selection, a size guide link and styling suggestions',
                width: 604,
                height: 1734,
              },
              caption: 'Product detail — The Verdant Suit (full page)',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/size-guide-overlay.webp',
                alt: 'Size guide overlay for suits & blazers: a table of sizes 36R to 46R with chest, waist and sleeve measurements, the 40R row highlighted, and a handwritten tip to size up when between sizes',
                width: 604,
                height: 430,
              },
              caption: 'Size guide overlay',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/added-to-bag-toast.webp',
                alt: 'Product page with a confirmation toast showing the item has been added to the bag',
                width: 604,
                height: 430,
              },
              caption: 'Added to bag — confirmation toast',
              frame: 'browser',
            },
          ],
        },
        {
          type: 'feature',
          eyebrow: 'Feature 03',
          title: 'Bag and checkout without surprises',
          notes: [
            {
              label: 'The user problem',
              text: 'Late costs and long forms make shoppers abandon checkout.',
            },
            {
              label: 'Design approach',
              text: 'The bag shows totals early, and checkout is split into shipping and payment, ending in a clear order confirmation.',
            },
            {
              label: 'Key decision',
              text: 'Totals, delivery and taxes are visible in an order summary on every checkout step, so nothing changes at the last moment.',
              highlight: true,
            },
            {
              label: 'Resulting experience',
              text: 'Shoppers always see what’s in their bag and what they’ll pay, from first add to order confirmation.',
            },
          ],
          gallery: [
            {
              image: {
                src: '/images/silky/shopping-bag.webp',
                alt: 'Shopping bag page listing the selected items next to an order summary with the total',
                width: 604,
                height: 987,
              },
              caption: 'Shopping bag',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/checkout-shipping.webp',
                alt: 'Checkout shipping step with the address form beside an order summary of totals, delivery and taxes',
                width: 604,
                height: 726,
              },
              caption: 'Checkout — shipping',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/checkout-payment.webp',
                alt: 'Checkout payment step with payment options and the same order summary showing the final total',
                width: 604,
                height: 703,
              },
              caption: 'Checkout — payment',
              frame: 'browser',
            },
            {
              image: {
                src: '/images/silky/order-confirmation.webp',
                alt: 'Order confirmation page closing the checkout with a summary of the completed order',
                width: 604,
                height: 1224,
              },
              caption: 'Order confirmation',
              frame: 'browser',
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
          text: 'More of the storefront in full — the landing page, brand story, category pages and the shopper’s account.',
        },
        {
          type: 'gallery',
          columns: 4,
          items: [
            {
              image: {
                src: '/images/silky/home-landing-page.webp',
                alt: 'Full-length home page in a browser window: the “Sharp is the new loud.” hero, a red drop marquee, a “Just landed” edit, most-wanted products, a lookbook band, brand promises, the story teaser, a full-catalogue banner, a contact form and the green footer',
                width: 389,
                height: 2028,
              },
              caption: 'Home — landing page',
            },
            {
              image: {
                src: '/images/silky/about-us-brand-story.webp',
                alt: 'About us page in a browser window: the “Quick to arrive. Made to last.” headline with a polaroid, a tailor cutting cloth, the brand story, key numbers on green, three brand values and a timeline, ending with a “Look sharp by Friday.” call to action',
                width: 389,
                height: 1426,
              },
              caption: 'About us — the brand story',
            },
            {
              image: {
                src: '/images/silky/category-shirts.webp',
                alt: 'Shirts category page in a browser window with a header image, category chips, a filter sidebar for size, fit and colour, a grid of shirts and a green “Any 3 shirts = $150” promo tile',
                width: 389,
                height: 872,
              },
              caption: 'Category — shirts',
            },
            {
              image: {
                src: '/images/silky/my-account-overview.webp',
                alt: 'My account overview in a browser window: “Good morning, James.” with an order in progress, the saved fit profile 40R · Slim, a 379-point rewards balance and saved-for-later items',
                width: 389,
                height: 737,
              },
              caption: 'My account — overview',
            },
          ],
        },
      ],
    },
    {
      number: '10',
      label: 'Interaction & prototyping',
      title: 'Every action gets an answer.',
      blocks: [
        {
          type: 'text',
          text: 'The prototype connects the full browse-to-purchase flow, including overlays: mini-cart drawer, sort menu, size guide and toasts for “added to bag”, “subscribed”, “link copied” and “message sent”. Each action produces visible feedback on the same page.',
        },
        {
          type: 'button',
          label: 'Open the interactive prototype in Figma',
          href: 'https://www.figma.com/proto/FHfIDGooYoPTiU40KGf14g/LearnFlix-%E2%80%94-Website---Product-Design?node-id=101-8&t=1lOWkyeB4AGR1iYs-1&scaling=min-zoom&content-scaling=fixed&page-id=94%3A3554&starting-point-node-id=101%3A8&show-proto-sidebar=1',
        },
        {
          type: 'gallery',
          columns: 2,
          items: [
            {
              image: {
                src: '/images/silky/sort-menu-overlay.webp',
                alt: 'Sort menu overlay in a browser window with the options Newest first (selected), Bestsellers, Price: low to high and Price: high to low',
                width: 604,
                height: 497,
              },
              caption: '1. Sort menu overlay',
            },
            {
              image: {
                src: '/images/silky/mini-cart-drawer.webp',
                alt: 'Mini-cart drawer sliding over a product page in a browser window: “Your bag (2)” confirms the Verdant Suit was added, lists two items, suggests a matching silk tie and square, and shows the $318.00 subtotal with checkout and view-bag buttons',
                width: 604,
                height: 497,
              },
              caption: '2. Mini-cart drawer after adding to bag',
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
          text: 'Task-based sessions with business-clothing shoppers will show whether they can find, size and buy an item without hesitation.',
        },
        {
          type: 'cards',
          label: 'Planned test tasks',
          variant: 'soft',
          items: [
            {
              title: 'Find a specific item',
              text: 'Can shoppers locate a green suit through search or categories?',
            },
            {
              title: 'Choose a size',
              text: 'Does the size guide help shoppers pick their size with confidence?',
            },
            {
              title: 'Complete checkout',
              text: 'Can shoppers go from bag to order confirmation without hesitation or errors?',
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
              title: 'Lower cart abandonment',
              text: 'Transparent totals and a short checkout should reduce drop-off between bag and payment.',
            },
            {
              title: 'Fewer size-related returns',
              text: 'An in-context size guide should help shoppers choose correctly the first time.',
            },
            {
              title: 'Stronger brand recall',
              text: 'Distinctive editorial art direction should make the store memorable and drops feel like events.',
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
          text: 'This project showed me how a loud brand and a quiet interface can coexist: the personality lives in the imagery and headlines, while navigation, forms and feedback stay predictable. Next, I would design the mobile checkout in detail, test the size guide with real measurements, and explore saved outfits to increase average order value.',
        },
      ],
    },
  ],
}
