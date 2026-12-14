import type { CaseStudy } from '../../types/caseStudy'

// Source: Figma FHfIDGooYoPTiU40KGf14g, frame 235:214 (“Case Study — Silky”).
// INCOMPLETE: the Figma MCP rate limit was hit mid-extraction. Section 08’s title
// (node 235:427) and sections 09–13 (nodes 235:575, 235:620, 235:652, 235:674, 235:695)
// still need their copy and images pulled from Figma.

export const silky: CaseStudy = {
  slug: 'silky',
  order: 3,
  name: 'Silky Hodgepodge',
  tagline: 'Sharp is the new loud',
  valueProp:
    'A bold menswear storefront that sells business clothing through weekly drops — editorial enough to excite, simple enough to buy in a few clicks.',
  card: {
    category: 'Fashion · E-commerce',
    summary:
      'A bold menswear storefront built around Friday drops: catalogue, product detail, lookbook and a friction-light checkout.',
    cover: {
      src: '/images/silky/cover.webp',
      alt: 'Silky Hodgepodge storefront home page with the “Sharp is the new loud” headline beside a model in a dark green double-breasted suit and red tie',
      width: 668,
      height: 520,
    },
    background: 'soft-blue',
  },
  hero: {
    image: {
      src: '/images/silky/hero-storefront-home.webp',
      alt: 'Silky Hodgepodge home page: the headline “Sharp is the new loud.” with a hand-drawn circle around “Loud”, a model in the Verdant suit on a blue panel, a pinned silk tie card, and buttons to shop the catalogue or view the lookbook',
      width: 1160,
      height: 741,
    },
    background: '#dceaf2',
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
      blocks: [
        {
          type: 'text',
          label: 'Research objective',
          text: 'Understand what gives shoppers confidence to buy business clothing online, and which steps between discovery and payment can be removed or clarified.',
        },
        {
          type: 'cards',
          label: 'Working assumptions that shaped the design',
          variant: 'soft',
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
      title: 'TODO: section title from Figma node 235:308',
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
        // TODO: user flow diagram (Figma 235:382, 1248×1223) not exported — rate limit.
        // Intended block:
        // {
        //   type: 'gallery',
        //   label: 'User flow — browse to purchase',
        //   columns: 1,
        //   items: [{
        //     image: { src: '/images/silky/user-flow-browse-to-purchase.webp', alt: '…', width: 1248, height: 1223 },
        //     caption: 'How a shopper moves from the landing page to a confirmed order: browsing by category or search, choosing a size, adding to bag, then shipping and payment — with sign-in as an optional branch.',
        //   }],
        // },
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
            },
            {
              image: {
                src: '/images/silky/sign-in-error.webp',
                alt: 'Sign-in page in its error state: a red banner says the email and password don’t match, the password field is outlined in red and shows how many attempts are left',
                width: 604,
                height: 430,
              },
              caption: 'Sign in — error state with inline explanation and recovery link.',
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
        // TODO: design-system sheet (Figma 235:421, 820×3327) not exported — rate limit.
        // Intended block: { type: 'image', image: { src: '/images/silky/design-system.webp', alt: '…', width: 820, height: 3327 } }
      ],
    },
    {
      number: '08',
      label: 'Final design & key features',
      title: 'TODO: section title from Figma node 235:427',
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
            },
            {
              image: {
                src: '/images/silky/search-results-green-suit.webp',
                alt: 'Search results for “green suit” laid out in the same grid as the catalogue, with the same filters and sorting',
                width: 389,
                height: 904,
              },
              caption: 'Search results — “green suit”',
            },
            {
              image: {
                src: '/images/silky/category-suits-blazers.webp',
                alt: 'Suits & blazers category page with its own header above a grid of tailored pieces',
                width: 389,
                height: 805,
              },
              caption: 'Category — suits & blazers',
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
            },
            {
              image: {
                src: '/images/silky/size-guide-overlay.webp',
                alt: 'Size guide overlay for suits & blazers: a table of sizes 36R to 46R with chest, waist and sleeve measurements, the 40R row highlighted, and a handwritten tip to size up when between sizes',
                width: 604,
                height: 430,
              },
              caption: 'Size guide overlay',
            },
            {
              image: {
                src: '/images/silky/added-to-bag-toast.webp',
                alt: 'Product page with a confirmation toast showing the item has been added to the bag',
                width: 604,
                height: 430,
              },
              caption: 'Added to bag — confirmation toast',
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
            },
            {
              image: {
                src: '/images/silky/checkout-shipping.webp',
                alt: 'Checkout shipping step with the address form beside an order summary of totals, delivery and taxes',
                width: 604,
                height: 726,
              },
              caption: 'Checkout — shipping',
            },
            {
              image: {
                src: '/images/silky/checkout-payment.webp',
                alt: 'Checkout payment step with payment options and the same order summary showing the final total',
                width: 604,
                height: 703,
              },
              caption: 'Checkout — payment',
            },
            {
              image: {
                src: '/images/silky/order-confirmation.webp',
                alt: 'Order confirmation page closing the checkout with a summary of the completed order',
                width: 604,
                height: 1224,
              },
              caption: 'Order confirmation',
            },
          ],
        },
      ],
    },
    // TODO: sections 09 More screens (235:575), 10 Interaction & prototyping (235:620, includes a
    // prototype button 235:628), 11 Validation plan (235:652), 12 Outcomes & impact (235:674) and
    // 13 Reflection & learnings (235:695) — not extracted (Figma MCP rate limit).
  ],
}
