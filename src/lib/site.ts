/**
 * Central site configuration for AJP Contractor Ltd.
 * Real contact details, service-area data and homepage content live here so the
 * marketing sections stay declarative and this shell can be reused across the
 * additional pages that will be added later (About, service pages, Gallery…).
 */

export const site = {
  name: "AJP Contractor Ltd",
  shortName: "AJP Contractor",
  tagline: "Rendering & Brickwork",
  url: "https://www.ajpcontractor.info",
  /**
   * ⚠️ The phone route was withdrawn at the client's request — every CTA on the
   * site now pushes to the enquiry form, so that enquiries arrive as a written
   * record with photos rather than as a missed call from scaffold.
   *
   * This is the ONLY remaining use: the privacy policy names a telephone number
   * for the data controller, which the client asked to keep. Nothing else on
   * the site may link to it. `localBusinessSchema()` no longer publishes the
   * number to Google either, so search results won't offer a call button.
   *
   * To reinstate calling, add the button back deliberately — `callLabel` was
   * deleted rather than left unused so it can't creep back into a template.
   */
  phoneHref: "tel:07412831146",
  whatsappHref: "https://wa.me/447412831146",
  email: "enquiries@ajpcontractor.info",
  emailHref: "mailto:enquiries@ajpcontractor.info",
  googleReviewsUrl: "https://g.page/r/CZvRf_wNBQ6DEAE/review",
  checkatradeUrl: "https://www.checkatrade.com/trades/ajpcontractor",
  /**
   * GA4 measurement ID. Public by design — it ships in the page source of every
   * site that uses it, so there is nothing to hide in an env var. Kept here
   * rather than inline in the component so swapping properties is one edit.
   */
  gaMeasurementId: "G-HJY2KCW9YY",
  serviceArea: [
    "Cheshire",
    "South Manchester",
    "Wirral",
    "Liverpool",
    "Wigan",
    "Chester",
    "North Wales",
  ],
} as const;

/**
 * Registered-entity and compliance details, used only by the privacy policy.
 *
 * ⚠️ THE THREE PLACEHOLDERS BELOW MUST BE FILLED IN BEFORE LAUNCH. They render
 * verbatim on /privacy, so an unfilled value is visible to the public — that is
 * deliberate, a silently-omitted company number is worse than an obvious gap.
 *
 * `retention` states what we promise in the policy. The analytics figure must
 * be kept in step with the *actual* data-retention setting in the GA4 property
 * (Admin → Data settings → Data retention) — GA4 defaults to 2 months, so
 * saying 14 here means someone has to go and change it.
 */
export const legalEntity = {
  /** TODO(joe): from Companies House. */
  companyNumber: "[company number to be added]",
  /** TODO(joe): the registered office as filed, not the site address. */
  registeredOffice: "[registered office address to be added]",
  /** TODO(joe): ICO data-protection fee registration — ico.org.uk/registration. */
  icoRegistration: "[ICO registration number to be added]",
  /** Hosting provider named in the policy's processor list. */
  hostingProvider: "Vercel Inc.",
  policyUpdated: "14 December 2026",
  retention: {
    unsuccessfulEnquiries: "12 months",
    customerRecords: "6 years",
    analytics: "14 months",
  },
} as const;

/** Build-time layout toggles from the design prototype. */
export const layoutFlags = {
  showTopBar: true,
  showBeforeAfter: true,
  showAreas: true,
} as const;

/**
 * Primary navigation. Kept to five top-level items so a first-time visitor
 * isn't overwhelmed (explicit request in the brief) — the service pages hang
 * off the Services dropdown and everything else is reachable from the footer.
 */
export const nav = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Silicone Render", href: "/services/silicone-render" },
      { label: "Monocouche Render", href: "/services/monocouche-render" },
      { label: "Smooth Render", href: "/services/smooth-render" },
      { label: "Brickwork & Walls", href: "/services/brickwork" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
] as const;

export type Service = {
  title: string;
  body: string;
  /** Label for the striped placeholder, used until a real photo is supplied. */
  placeholder: string;
  /** Destination for the card. Brickwork sub-pages land on the brickwork hub
   *  until their own pages are written. */
  href: string;
  /**
   * Real client photograph. Where this is absent the card falls back to the
   * placeholder, so the grid still reads correctly.
   * Alt text is descriptive rather than keyword-stuffed — it's read aloud by
   * screen readers and is what image search indexes.
   */
  image?: { src: string; alt: string };
};

export const renderingServices: Service[] = [
  {
    title: "Silicone Render",
    placeholder: "silicone render finish",
    href: "/services/silicone-render",
    image: {
      src: "/images/services/silicone.jpg",
      alt: "Bungalow extension finished in pale grey silicone render, with white uPVC door and windows",
    },
    body: "Flexible, breathable and water-repellent. A durable, low-maintenance finish that resists cracking and stays cleaner for longer.",
  },
  {
    title: "Monocouche Render",
    placeholder: "monocouche render",
    href: "/services/monocouche-render",
    image: {
      src: "/images/services/monocouche-2.jpg",
      alt: "Two-storey house finished in cream monocouche render, with dark grey window frames and block paving",
    },
    body: "A through-coloured, one-coat system applied for a consistent, hard-wearing finish — ideal for new builds and extensions.",
  },
  {
    title: "Traditional Smooth Render",
    placeholder: "smooth sand & cement",
    href: "/services/smooth-render",
    image: {
      src: "/images/services/traditional.jpg",
      alt: "Property being finished in grey traditional smooth render, scaffold still in place",
    },
    body: "Classic sand-and-cement rendering, hand-finished smooth for a clean, timeless look on any property.",
  },
];

export const brickworkServices: Service[] = [
  {
    title: "Boundary Walls",
    placeholder: "boundary wall",
    href: "/services/brickwork#boundary-walls",
    image: {
      src: "/images/services/boundary-wall.jpg",
      alt: "Brick boundary wall with brick-on-edge coping running alongside a driveway",
    },
    body: "Solid, well-pointed boundary walls built to last.",
  },
  {
    title: "Garden Walls",
    placeholder: "garden wall",
    href: "/services/brickwork#garden-walls",
    image: {
      src: "/images/services/garden-wall.jpg",
      alt: "Newly built red brick garden wall with neatly struck mortar joints",
    },
    body: "Feature and retaining garden walls, neatly finished.",
  },
  {
    title: "House Extensions",
    placeholder: "extension brickwork",
    href: "/services/brickwork#extension-brickwork",
    image: {
      src: "/images/services/extension.jpg",
      alt: "House extension under construction in brick and blockwork, with timber roof trusses in place",
    },
    body: "Brick & blockwork for extensions and renovations.",
  },
];

export type WhyPoint = { num: string; title: string; body: string };

export const whyPoints: WhyPoint[] = [
  {
    num: "01",
    title: "Experienced Specialists",
    body: "Focused on rendering and selected brickwork — high-quality finishes across a wide range of residential projects.",
  },
  {
    num: "02",
    title: "Clear Communication",
    body: "Straightforward and transparent, from quotation right through to completion.",
  },
  {
    num: "03",
    title: "Quality Workmanship",
    body: "Genuine attention to detail, built to perform and look good for years.",
  },
  {
    num: "04",
    title: "Professional Service",
    body: "Reliable, organised and professional from your first enquiry to the final walk-round.",
  },
];

/**
 * Homepage before/after pair.
 *
 * Two further pairs are available in `reference/source-images/Monocouche
 * render/` (before2/after2, before3/after3) if this one is ever swapped out —
 * note `after3` has a broken EXIF orientation and needs rotating first.
 */
export const beforeAfter = {
  before: {
    src: "/images/projects/monocouche-before.jpg",
    alt: "Detached house under scaffold before rendering, with bare blockwork elevations",
  },
  after: {
    src: "/images/projects/monocouche-after.jpg",
    alt: "The same house after completion, finished in cream monocouche render with dark grey feature panels",
  },
} as const;

export type Project = {
  title: string;
  /** Service label. Real locations can be added here once confirmed. */
  meta: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

/**
 * Homepage project before/afters, shown beneath the featured pair.
 *
 * `meta` deliberately names the service rather than a town — the previous
 * placeholder copy invented locations (Wilmslow, Hale, Knutsford) which we
 * can't stand behind. Swap in real locations once they're confirmed.
 */
export const projects: Project[] = [
  {
    title: "Pebbledash removed, re-rendered",
    meta: "Silicone render",
    before: {
      src: "/images/projects/silicone-rerender-before.jpg",
      alt: "Bungalow with tired pebbledash render being stripped back, scaffold in place",
    },
    after: {
      src: "/images/projects/silicone-rerender-after.jpg",
      alt: "The same bungalow finished in smooth cream silicone render",
    },
  },
  {
    title: "Full render",
    meta: "Silicone render",
    before: {
      src: "/images/projects/render-semi-before.jpg",
      alt: "Semi-detached house and rear extension before rendering, scaffold in place",
    },
    after: {
      src: "/images/projects/render-semi-after.jpg",
      alt: "The same house and extension finished in a pale render",
    },
  },
  {
    title: "Wall rebuild",
    meta: "Brickwork",
    before: {
      src: "/images/projects/wall-rebuild-before.jpg",
      alt: "Collapsed roadside brick wall behind hazard tape, rubble across the pavement",
    },
    after: {
      src: "/images/projects/wall-rebuild-after.jpg",
      alt: "The same boundary rebuilt as a curved brick wall with a neat coping course",
    },
  },
];

/**
 * Headline figures from the Checkatrade profile, captured 25 July 2026.
 *
 * These are the only rating numbers used anywhere on the site, because they're
 * the only ones a visitor can check for themselves in one click. Re-read the
 * profile and update all four together — never round the score up.
 */
export const reviewStats = {
  checkatradeScore: "9.94",
  checkatradeOutOf: 10,
  checkatradeCount: 55,
  checkatradeMemberSince: "February 2024",
} as const;

/**
 * Coarse job type, used to pull the relevant reviews onto a service page.
 * Deliberately broad: customers write "rendering", not "silicone thin-coat", so
 * tagging any tighter would mean putting words in their mouths.
 */
export type ReviewTag = "render" | "brickwork" | "plastering" | "extension";

export type Review = {
  /** Verbatim, including the customer's own typos — these are checkable. */
  quote: string;
  /**
   * Shortened for the homepage 3-up, where the full quote would blow the card
   * out. Verbatim opening of `quote` plus an ellipsis — never a paraphrase.
   */
  excerpt?: string;
  /** Checkatrade publishes a job title above each review; Google doesn't. */
  title?: string;
  /** First name + last initial, as published on the platform. */
  name: string;
  source: "Google" | "Checkatrade";
  /**
   * Checkatrade scores out of 10 and publishes the figure; Google is 5 stars.
   * Stored as the platform states it so the two are never averaged together.
   */
  rating: { value: string; outOf: 5 | 10 };
  /**
   * ISO date the review was posted. Drives ordering and the visible month.
   * Checkatrade prints an exact date; Google only shows "10 months ago", so the
   * two Google entries are dated to the nearest month and could be a few weeks
   * out either way.
   */
  date: string;
  /** Outward postcode of the job — Checkatrade shows this, Google doesn't. */
  postcode?: string;
  tags?: ReviewTag[];
  /** The client's photo of the job this review is about. */
  photo?: { src: string; alt: string };
  /** Carried on the homepage — the three the client matched to photos. */
  featured?: boolean;
};

/**
 * Genuine reviews, transcribed from the Google and Checkatrade profiles on
 * 25 July 2026 (source screenshots kept in `reference/review-source/`).
 *
 * Newest first. Quotes are verbatim — resist the urge to fix the spelling, as
 * the value of these is that a visitor can find the same words on the platform.
 */
export const reviews: Review[] = [
  {
    title: "Back of the house needed K Rend. It was a tricky job because of the conservatory",
    quote:
      "First and foremost service with a smile. Turned up on time and were diligent workers. Always cleared up each day. Respectful of the property. Did a really good job - my wife said so and therefore must be !!!",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2026-06-19",
    postcode: "CH49",
    tags: ["render"],
    featured: true,
    photo: {
      src: "/images/reviews/k-rend-rear-elevation.jpg",
      alt: "Rear elevation of a semi-detached house finished in cream K Rend, worked around an existing conservatory",
    },
  },
  {
    title: "Rendering a wall on three levels",
    quote:
      "Declan and Adam arrived promptly and got to work straight away. The standard of work was very high and everything was left tidy. I am very pleased with the job and would reccomend them without hesitation.",
    name: "John H",
    source: "Checkatrade",
    rating: { value: "9.67", outOf: 10 },
    date: "2026-05-21",
    postcode: "WN1",
    tags: ["render"],
  },
  {
    title: "Thumbs up from me",
    quote:
      "Very satisfied with a job well done. Quote was received quickly and the work was completed with no issues. Would definitely recommend AJP",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2026-04-10",
    postcode: "L18",
  },
  {
    title: "hallway and stairs plastering",
    quote:
      "plaster hallway and stairs did a fantastic job thenks Adam decland and Rob",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2026-04-04",
    postcode: "CH1",
    tags: ["plastering"],
  },
  {
    title: "A+ service",
    quote: "Spot on service, from first contact to last.",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2026-03-29",
    postcode: "CH8",
  },
  {
    title: "Top Quality Work",
    quote:
      "Excellent work by Adam and Declan on my mothers bungalow, thank you. I would likely recommend AJP for brickwork and rendering.",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2026-02-24",
    postcode: "LL11",
    tags: ["render", "brickwork"],
  },
  {
    title: "Highly recommended and professional",
    quote:
      "AJP was quick and have done an amazing job, so much they I have asked for quotes for them to do other work for me. I would highly recommend these as the services were fantastic",
    name: "Tracey B",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2026-02-19",
    postcode: "WA1",
  },
  {
    title: "Great quality of workmanship",
    quote:
      "They communicated throughout, giving choices of colour. They arrived promptly and worked swiftly and great quality of work. They cleaned up afterwards and I now have a great looking front garden wall. I would have no problem recommending them for this type of work.",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "9.67", outOf: 10 },
    date: "2026-02-10",
    postcode: "WA15",
    tags: ["brickwork"],
  },
  {
    title: "Outstanding workmanship",
    quote:
      "Brilliant. Excellent workmanship and a really clean job. Rob was extremely professional, polite and commited to getting the job done properly. I'd highly recommend these guys to anybody looking for a top quality job with outstanding service and an extremely reasonable price",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-11-12",
    postcode: "LL19",
  },
  {
    quote:
      "Adam and his team Declan, Rob and Jackson are indeed a rare find. We cannot rate these guys highly enough. As well as their work being first class and top rate, they have a fabulous attention to detail, pointing out to us with their experience, what they think would look right for our house and making it just that little bit better which in turn made a massive difference to the overall finish. The most rare of things, in our opinion these days is the absolute respect they all have for our home. Polite, understanding and fantastic to work with, super communication through every step.",
    excerpt:
      "Adam and his team Declan, Rob and Jackson are indeed a rare find. We cannot rate these guys highly enough. As well as their work being first class and top rate, they have a fabulous attention to detail…",
    name: "Karen M",
    source: "Google",
    rating: { value: "5", outOf: 5 },
    date: "2025-09-01",
    tags: ["render"],
    featured: true,
    photo: {
      src: "/images/reviews/pale-green-render-full-house.jpg",
      alt: "Detached cottage rendered throughout in pale green, with the porch gable and rear elevation finished to match",
    },
  },
  {
    title: "Plasterin of living room and hallway walls",
    quote: "Plastering was well done and completed quickly and efficiently.",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-06-22",
    postcode: "CH43",
    tags: ["plastering"],
  },
  {
    title: "Rendering",
    quote:
      "Brilliant company. Prompt, clean & very professional. I was kept updated at all times. Work was carried out to a very high standard and was left spotless. 5* service.",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-06-17",
    postcode: "L23",
    tags: ["render"],
  },
  {
    title: "Rendering to front and side of house. Plastering to ceiling and walls",
    quote:
      "After using this company for the first time to do some Rendering to the front and side of my house and plastering to my ceiling and walls I can honestly say it has been a pleasure having these guys do some work for me because they were punctual tidy and understanding from start to finish Adam has been both professional and helpful and I would strongly recommend this company to anyone who is looking for any Rendering plastering and Brickwork and I will definitely be using this company again",
    excerpt:
      "After using this company for the first time to do some Rendering to the front and side of my house and plastering to my ceiling and walls I can honestly say it has been a pleasure having these guys do some work for me…",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-06-06",
    postcode: "SY13",
    tags: ["render", "plastering"],
  },
  {
    quote:
      "Brilliant service from start to finish. Professional , quick and tidy. I've had a lot of render and plastering done in my house and this is by far the neatest and best finish . Team were polite and friendly would highly recommend",
    name: "Stephanie T",
    source: "Google",
    rating: { value: "5", outOf: 5 },
    date: "2025-05-15",
    tags: ["render", "plastering", "extension"],
    featured: true,
    photo: {
      src: "/images/reviews/white-render-rear-extension.jpg",
      alt: "Single-storey rear extension finished in white render, with bi-fold doors and the original brickwork left exposed alongside",
    },
  },
  {
    title: "Main bedroom and hallway plastering",
    quote:
      "Found AJP very professional and prompt in their communication. Arranged a date to come and do the work and turned up exactly when they had arranged. The areas plastered look fabulous and they left absolutely no mess at all. Very clean and tidy. Would have no hesitation in recommending. Will certainly use them again when we get round to the next two rolms",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-05-09",
    postcode: "LL18",
    tags: ["plastering"],
  },
  {
    title: "External render patches",
    quote:
      "Adam and the guys turned up when they said they would, did the job they'd promised to do, cleaned up leaving everywhere tidy. Job done. Everyone was very lovely too. Not the cheapest but you get what you pay for and, as our jobs were fiddly and small areas, we were very pleased that they agreed to take on the work. We would definitely use AJP Contractors for any future work.",
    excerpt:
      "Adam and the guys turned up when they said they would, did the job they'd promised to do, cleaned up leaving everywhere tidy. Job done. Everyone was very lovely too…",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-05-06",
    postcode: "LL19",
    tags: ["render"],
  },
  {
    title: "Rendering of small extension",
    quote:
      "AJP contractors were brilliant , came to quote last week and managed to fit the job in this week after the bank holiday. Service was efficient and professional. Finish is high quality and very neat much better than other work I've had before. AJP team were polite and friendly, cleaned up with no mess left. Would highly recommend and use again",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-04-23",
    tags: ["render", "extension"],
  },
  {
    title: "Rendering a gable wall",
    quote:
      "Ours was a small rendering job, removing old render and replacing with K Rend. AJP consulted and communicated well, helping us choose a good colour match, they were timely and cleared up well daily. We are very pleased with the work.",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-04-14",
    postcode: "WA6",
    tags: ["render"],
  },
  {
    title: "Laundry room",
    quote:
      "Excellent work completed and on time, with regularly communication, they arrived on time on the days they said they would. They were friendly and respectful and they treated my property with respect. They cleaned up and mess at the end of each day. Highly recommended.",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2025-02-18",
    postcode: "LL19",
  },
  {
    title: "En-suite",
    quote:
      "Adam done a fantastic job no hassle whatsoever definitely will be in contact with him again in the near future thanks .",
    name: "Verified reviewer",
    source: "Checkatrade",
    rating: { value: "10", outOf: 10 },
    date: "2024-11-11",
    postcode: "LL18",
  },
];

/** The three the client matched to job photos — used on the homepage. */
export const featuredReviews = reviews.filter((review) => review.featured);

/**
 * Reviews for one job type, newest first. Returns an empty array rather than
 * falling back to unrelated reviews — a rendering quote under a brickwork
 * heading reads as filler, which is the opposite of what these are for.
 */
export function reviewsByTag(tag: ReviewTag) {
  return reviews.filter((review) => review.tags?.includes(tag));
}

/** "May 2026" — the platforms show a date, so we show one too. */
export function reviewMonth(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
}

export const towns = [
  "Wilmslow",
  "Alderley Edge",
  "Prestbury",
  "Knutsford",
  "Hale",
  "Hale Barns",
  "Bowdon",
  "Altrincham",
  "Stockton Heath",
  "Lymm",
  "Tarporley",
  "Heswall",
  "Caldy",
  "Formby",
  "Chester",
] as const;

/**
 * Coverage grouped by region for the "Areas we cover" page.
 *
 * Each town here is a candidate for its own location landing page later
 * (`/areas-we-cover/<slug>`). Until those exist the town is listed as plain
 * text — add a `href` to turn it into a link once the page is written.
 */
export type AreaRegion = {
  name: string;
  blurb: string;
  towns: string[];
};

export const areaRegions: AreaRegion[] = [
  {
    name: "Cheshire",
    blurb:
      "Our busiest area. A mix of period property re-renders, new-build monocouche and garden walling across the Cheshire villages.",
    towns: [
      "Wilmslow",
      "Alderley Edge",
      "Prestbury",
      "Knutsford",
      "Tarporley",
      "Lymm",
      "Stockton Heath",
      "Northwich",
      "Congleton",
      "Macclesfield",
    ],
  },
  {
    name: "South Manchester",
    blurb:
      "Extensions, full re-renders and boundary walls throughout the south Manchester suburbs and the Trafford villages.",
    towns: [
      "Hale",
      "Hale Barns",
      "Bowdon",
      "Altrincham",
      "Didsbury",
      "Cheadle",
      "Sale",
      "Timperley",
      "Wilmslow Road corridor",
    ],
  },
  {
    name: "Wirral & Chester",
    blurb:
      "Coastal properties where a breathable, water-repellent silicone system earns its keep, plus brickwork across the Chester area.",
    towns: [
      "Heswall",
      "Caldy",
      "West Kirby",
      "Hoylake",
      "Neston",
      "Chester",
      "Tarvin",
      "Christleton",
    ],
  },
  {
    name: "Liverpool, Wigan & North Wales",
    blurb:
      "Renovation and developer work across Merseyside and Wigan, and selected projects over the border into North Wales.",
    towns: [
      "Formby",
      "Crosby",
      "Woolton",
      "Aigburth",
      "Wigan",
      "Standish",
      "Flintshire",
      "Deeside",
      "Wrexham",
    ],
  },
];

export const serviceOptions = [
  "Silicone render",
  "Monocouche render",
  "Smooth render",
  "Boundary / garden walls",
  "Entrance pillars",
  "Extension brickwork",
  "Other",
] as const;

export const timelineOptions = [
  "ASAP",
  "Within 1 month",
  "Within 3 months",
  "Within 6 months",
  "Just gathering quotes",
] as const;

export const budgetOptions = [
  "Under £2,500",
  "£2,500 – £5,000",
  "£5,000 – £10,000",
  "£10,000 – £20,000",
  "£20,000+",
] as const;
