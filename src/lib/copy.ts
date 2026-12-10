/**
 * DRAFT copy for the homepage and shared pages, for owner review.
 * Product-page copy lives in catalog.ts.
 *
 * Rules: docs/marketing-site/SPEC.md section 2 (as amended 2026-10-02).
 * - Pricing (owner, 2026-12-10): Standard $99 a month, Plus $199 a month, no
 *   setup fee, no commission; customers pay a 5% service fee at checkout.
 * - Payments: each restaurant has its own payment account and is the
 *   merchant of record. WunTab is never described as the processor.
 * - No invented testimonials, logos, customer counts or performance numbers.
 * - No ranking or indexing guarantees; never "Google can't read JavaScript".
 * - Review requests are never described as going only to happy guests.
 * - No delivery provider or POS names.
 */
export const copy = {
  brand: "WunTab",
  cta: {
    primary: "Get Started",
    secondary: "See how it works",
    login: "Log in",
    talk: "Talk to us",
  },
  hero: {
    headline: "More direct orders. More repeat customers. One platform.",
    /** Metadata description. The page itself shows `line`. */
    sub: "WunTab brings your website, online ordering, delivery, catering, guest experience, marketing, and restaurant operations together in one platform.",
    line: "Your website, online ordering, delivery, and marketing, built and run for you.",
    inputLabel: "Your restaurant's name",
    /**
     * The trust line over the headline, word for word from the owner's
     * pricing decision of 2026-12-10 (Standard from $99 a month, no
     * commission, no setup fee).
     */
    trust: "Plans from $99 a month · No commission · No setup fee",
    /** The hero animation: one sentence for screen readers, and its pause button. */
    demo: {
      description:
        "An animation: on a phone, a diner orders a 16-inch Pepperoni Pizza with a hot-honey drizzle from Palm&Stone Pizza, our demo restaurant, and the order arrives as a new ticket on the kitchen display.",
      pause: "Pause the animation",
      play: "Play the animation",
    },
  },
  /** The built visuals (src/components/visuals): one sentence each for screen readers, and shared captions. */
  visuals: {
    delivery:
      "An animation: a delivery checkout on Palm&Stone Pizza's website, our demo restaurant, then the tracking page, where a small map shows the driver on the way.",
    catering:
      "An animation: the demo restaurant's catering page, with a photo of a catering spread, where a customer fills in the catering enquiry form and sends it.",
    storefront:
      "An animation: the demo restaurant's own website, with a photo of its pizza oven and its featured dishes with photos and prices, then a tap on Order online that opens the menu.",
    kitchen:
      "An animation of the kitchen display on a screen: tickets in New, Preparing and Ready with running timers, and one order moving from New to Preparing.",
    dashboard:
      "The demo restaurant's dashboard: net sales for the last 30 days with the daily sales line, orders and average order.",
    search:
      "An illustration of a search result for the demo restaurant's menu page, listing dishes with their prices.",
    receipt:
      "An order's charges, line by line: the dish, subtotal, the customer's 5% service fee, tax, tip and total.",
    flow: "An animated diagram of a delivery order's six steps, from the customer's phone to WunTab, your kitchen, a driver and the customer.",
    orders:
      "An animation of the WunTab orders dashboard for the demo restaurant: the order list with status, prep time and totals, then one order's details opening, with its items, totals and the Mark ready button.",
    settings:
      "The online ordering settings: accepting orders, prep time, the ASAP quote and closing time, with controls to pause ordering and adjust prep time. Prep time goes from 20 to 25 minutes.",
    editor:
      "The menu editor in the WunTab dashboard: the demo restaurant's Pepperoni Pizza with its photo, name, category, price, availability set to Available, and its two modifier groups, Size and Extras.",
    loyalty:
      "An animation: the demo restaurant's order confirmation on a phone, where a reward card appears for a returning customer: their next cannoli is on the restaurant.",
    menu:
      "The demo restaurant's online menu on a phone: the Pizzas category, each pizza with its name, price, description and photo.",
    upsell:
      "The demo restaurant's dish sheet for Pepperoni Pizza on a phone, with its photo and two suggestions under Goes well with: Garlic Knots and Loaded Fries.",
    sms:
      "A text message on a phone's lock screen from the demo restaurant: Your order #1930 at Palm&Stone Pizza is confirmed. Pickup in about 20 minutes.",
    demoCaption: "Demo restaurant",
    searchCaption: "Illustration. We don't promise rankings.",
  },
  /** Homepage tabs, each with one built visual (src/app/page.tsx). At most two short lines each (2026-10-13). */
  outcomes: {
    heading: "What changes when orders come to you.",
    items: [
      {
        key: "direct",
        label: "More direct orders",
        lines: [
          "Customers order on your own website, under your name.",
          "Pickup, delivery, catering requests, and orders for later.",
        ],
      },
      {
        key: "repeat",
        label: "More repeat customers",
        lines: [
          "Every direct order adds a real customer to your list.",
          "Loyalty, texts, and automatic campaigns bring them back.",
        ],
      },
      {
        key: "busywork",
        label: "Less busywork",
        lines: [
          "Every order in one place, from new to done.",
          "Pause ordering or raise prep times in one tap.",
        ],
      },
    ],
  },
  /**
   * The savings calculator (homepage, between products and how it works).
   * The range is the commission third-party delivery apps publish for
   * restaurants' delivery orders (the largest app's own US merchant pricing
   * page lists 15%, 25% and 30% plans; sources in COPY.md, never named here).
   * No averages: both numbers are the owner's own.
   */
  savings: {
    heading: "What commission would you keep?",
    orders: "Delivery-app orders per week",
    value: "Average order value",
    result: "Estimated commission kept each year",
    empty: "Enter both numbers to see the range.",
    /** Filled in on load so the range shows at once (owner, 2026-10-19), with the note that says so. */
    example: { orders: 60, value: 30, note: "Example — change these" },
    low: 15,
    high: 30,
    assumption: "Third-party apps charge 15–30% commission; WunTab charges no commission.",
  },
  /** The one dark band on the homepage. The line restates the Kitchen Display entry in catalog.ts. */
  kitchen: {
    heading: "Every order on one screen in your kitchen.",
    line: "Orders show up in the order they came in, and your team moves each one from new to ready.",
  },
  products: {
    heading: "Everything you need to sell direct.",
    /** Large panels on the homepage, in this order. */
    slugs: ["online-ordering", "delivery", "catering", "order-management"],
    /** The phone cards' link line (owner, 2026-10-19). The arrow after it is drawn, aria-hidden. */
    more: "Learn more",
  },
  steps: {
    heading: "How it works",
    items: [
      { title: "We build your site", line: "Your website and menu, built and loaded by us." },
      { title: "We connect your kitchen", line: "Orders go into your POS and print on your kitchen printer." },
      { title: "You say yes", line: "You look it over, then customers start ordering." },
    ],
  },
  beliefs: { heading: "What we believe" },
  /** Homepage, in the proof row's place until there are customers to show (owner, 2026-10-13). */
  founding: {
    heading: "We're new. That works in your favor.",
    points: [
      "The people who built WunTab set up your restaurant themselves.",
      "You get a direct line, not a ticket queue.",
      "Founding restaurants shape what we build next.",
      /** From the hero's trust line (owner, 2026-10-20). Source: /terms 1.2 (your customer list is yours). */
      "Your customers, your data.",
    ],
  },
  stories: { heading: "Restaurants on WunTab" },
  scale: {
    heading: "One restaurant or fifty.",
    sub: "Locations, groups, and franchises on one account, with controls at the level you choose.",
  },
  /** On /how-it-works, as one question under this heading (the list it replaced, word for word in substance). */
  integrations: {
    heading: "Works with what you already use.",
    question: "What does WunTab work with?",
    answer:
      "Payment integrations and third-party delivery. WunTab connects to your POS. If your POS isn't compatible, orders go to a kitchen printer.",
  },
  pricing: {
    heading: "What it costs you",
    /**
     * The two plans, Standard first (owner, 2026-12-10). Prices, text
     * allowances and every included line are the owner's; the summaries
     * restate the hero line and the Plus list. No "most popular" label.
     */
    plans: [
      {
        name: "Standard",
        price: "$99",
        period: "a month",
        summary: "Your website, online ordering, and marketing, built and run for you.",
        items: [
          "Your website on your own web address, with SEO",
          "Online ordering: pickup, scheduled orders, and delivery",
          "Catering requests",
          "Rewards program",
          "POS connection, with orders printing on your kitchen printer",
          "Reports",
          "Email campaigns to your guest list",
          "500 marketing texts a month",
        ],
      },
      {
        name: "Plus",
        price: "$199",
        period: "a month",
        summary: "Standard, with your own app for your customers.",
        lead: "Everything in Standard, plus:",
        items: [
          "Your own app in the App Store and Google Play",
          "Push notifications to people who use your app",
          "2,000 marketing texts a month",
        ],
      },
    ],
    /** Under both plan cards, word for word from the owner (2026-12-10). */
    note: "Customers pay a 5% service fee at checkout, shown before they pay. No setup fee. No commission. Cancel anytime.",
    /** /pricing's answer to `termsQuestion`, word for word from the owner (2026-12-10). */
    body: "Standard is $99 a month and Plus is $199 a month. There is no setup fee and no commission on your orders. Your customers pay a 5% service fee, shown at checkout before they pay.",
    more: "Questions about delivery, catering, or several locations? Talk to us and we will walk through it.",
    /**
     * /pricing's comparison, under the plan cards (owner, 2026-10-13). Every
     * cell's source is in COPY.md: WunTab's are /terms and the privacy
     * policy; the apps' are the largest delivery app's own public merchant
     * and help pages (never named here). "Who gets paid" describes the
     * intended model (owner, 2026-10-13): each restaurant is paid through its
     * own merchant account with our payment partner, a build commitment in
     * REGISTER.md next to the 5% fee.
     */
    compare: {
      heading: "WunTab next to a delivery app",
      us: "WunTab",
      them: "Delivery apps",
      rows: [
        {
          label: "What the restaurant pays per order",
          us: "No commission on any order. Your plan is a set price: $99 or $199 a month.",
          them: "15–30% commission on each delivery order.",
        },
        {
          label: "What the customer pays",
          us: "Your menu prices, tax, any tip, and a 5% service fee shown before they pay. Delivery adds the driver's fee.",
          them: "Menu prices, plus the app's service fee (often 15% of the order) and a delivery fee.",
        },
        {
          label: "Whose name is on the order",
          us: "Yours. They order on your own website.",
          them: "The app's. They order in the app.",
        },
        {
          label: "Who gets the customer's details",
          us: "You. Your customer list is yours, and you can take it with you.",
          them: "The app. The customer's account, email and phone sit with the app.",
        },
        {
          label: "Who gets paid",
          us: "You, through your own merchant account.",
          them: "The app collects the payment and pays you out, after its commission.",
        },
      ],
    },
    /** /pricing asks these; the answers are `body` and `more`. */
    termsQuestion: "What exactly are the terms?",
    moreQuestion: "What about delivery, catering, or several locations?",
    /** /pricing's own questions, word for word from the owner (2026-12-10). */
    faq: [
      {
        question: "What's the difference between Standard and Plus?",
        answer:
          "Plus adds your own app in the App Store and Google Play, push notifications to people who use it, and 2,000 marketing texts a month instead of 500.",
      },
      {
        question: "What counts as one text?",
        answer:
          "One text up to 160 characters. A longer text counts as two, and a text with a picture counts as three. Unused texts don't carry over. If you run out, marketing texts pause until next month. Order updates to your customers never count.",
      },
      {
        question: "Do I need to buy hardware?",
        answer:
          "No. We don't supply a tablet, and you don't need to buy one. WunTab connects to your POS, and your online orders print on your kitchen printer like any other order.",
      },
      {
        question: "Can customers pay in cash?",
        answer: "Not today. Orders on your website are paid online at checkout.",
      },
      {
        question: "What if an order is cancelled or refunded?",
        answer:
          "If an order is cancelled, the customer isn't charged. If you refund an order in full, the customer gets everything back, including the 5%.",
      },
    ],
  },
  faq: {
    heading: "Questions owners ask",
    items: [
      {
        question: "What do I own?",
        answer:
          "Your menu, your photos, the words you write and your customer list are yours, and you take them with you if you leave. The website we build, its design and the platform behind it are ours, and you use them while you're with us. If you registered your own web address it stays yours. If we registered one for you, it's ours unless we agree to transfer it.",
      },
      {
        question: "Is WunTab a marketplace?",
        answer:
          "No. Customers order on your own website. Your name is on everything, and the customer is yours.",
      },
      {
        question: "How does delivery work if I don't have drivers?",
        answer:
          "WunTab requests third-party delivery for each delivery order. The driver picks up from you and delivers to the customer. You never build a fleet.",
      },
      {
        question: "Who gets the money?",
        answer:
          "You do. Every restaurant has its own payment account and is the merchant of record. Customer payments go into your account.",
      },
      {
        question: "Is there a monthly fee or a contract?",
        answer:
          "There is a monthly fee: $99 for Standard or $199 for Plus. There is no contract. You pay month to month and can cancel anytime.",
      },
      {
        question: "Do my customers see the 5%?",
        answer: "Yes. The fee is shown to the customer at checkout, before payment is taken.",
      },
      {
        question: "Can search engines read my menu?",
        answer:
          "Yes. Every dish and price is in the page itself, so search engines can read them. Nobody can promise rankings, and we don't.",
      },
      {
        question: "Does it work with my POS?",
        answer:
          "WunTab connects to your POS. If your POS isn't compatible, orders go to a kitchen printer.",
      },
      {
        question: "Do I have to set anything up myself?",
        answer:
          "No. We build the site, load your menu, and connect your kitchen. You look it over and say yes.",
      },
    ],
  },
  finalCta: {
    heading: "Take control of your restaurant's direct business.",
    /** Under the button (owner, 2026-10-13). It replaces the line that sat above it. */
    after: "20-minute call. We show WunTab on your own menu. No pressure.",
    message: "Or send a message",
  },
  /** The desktop footer's bottom bar (owner, 2026-10-20): it follows the address, so no "Or". */
  footer: { message: "Send a message" },
  /** The header menus (owner, 2026-10-20: option A). */
  nav: {
    /** Under a hairline at the bottom of the Product menu, then its two links. */
    newTo: "New to WunTab?",
    howItWorks: "See how it works",
    pricing: "Pricing",
    /** The Product menu's demo card, under the restaurant's name. */
    demoCard: "Order like a guest and see what your customers get. Orders here aren't real.",
  },
  /**
   * /contact: the form posts to /api/contact, which emails hello@wuntab.com.
   * Get Started lands here too, as /contact?intent=call (owner, 2026-10-19).
   */
  contact: {
    headline: "Send us a message.",
    line: "Tell us about your restaurant. We reply within one business day.",
    fields: { name: "Your name", restaurant: "Restaurant", phone: "Phone", email: "Email", message: "Message" },
    /** Under the phone box when it holds part of a number (owner, 2026-11-18). */
    phoneIncomplete: "Enter all 10 digits",
    send: "Send message",
    sending: "Sending",
    sent: "Thanks. Your message is on its way. We reply within one business day.",
    failed: "We couldn't send your message. Please email us instead:",
    /** Only while Get Started goes somewhere else (a scheduling link). */
    call: "Rather talk? Book a 20-minute call.",
    /**
     * /contact?intent=call: the page as a call request. Phone-first (owner,
     * 2026-12-10): the phone is required and comes after the name; the email
     * and the message are optional, and the message keeps this line.
     */
    callIntent: {
      headline: "Book a 20-minute call.",
      line: "Tell us how to reach you. We'll set up a time and show WunTab on your own menu.",
      message: "I'd like a 20-minute call. Best time to reach me: ",
      phone: "Phone (for the call)",
    },
  },
  /** /about. The beliefs render only once the owner has written them (beliefs.ts). */
  about: {
    headline: "About WunTab",
    line: "We build and run restaurant websites, online ordering, delivery, and marketing, so orders come to you.",
    forHeading: "Who WunTab is for",
    forLine: "Every restaurant is set up by hand. We build the site, load your menu, and connect your kitchen.",
    reach: "Reach us",
  },
  howItWorks: {
    headline: "How WunTab works",
    sub: "Six steps, one platform. Each one feeds the next.",
  },
  notFound: {
    heading: "That page isn't here.",
    body: "The address you typed doesn't exist on this site.",
    cta: "Back to the home page",
  },
} as const;
