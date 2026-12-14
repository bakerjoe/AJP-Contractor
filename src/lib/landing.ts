/**
 * Google Ads landing pages — one per campaign (Rendering, Walls, Plastering).
 *
 * These live at `/quote/<slug>` and are deliberately different from the
 * service pages:
 *
 *  - noindex and left out of the sitemap, so they never compete with the
 *    service pages in organic search;
 *  - no main navigation, one job: a WhatsApp message or a short form;
 *  - copy written to filter. The brief is affluent homeowners in Cheshire and
 *    South Manchester with whole-elevation / whole-house / substantial-wall
 *    projects. Trade, labour-only, small repairs, DIY, materials and job
 *    seekers are told plainly that this isn't for them.
 *
 * Message match: each ad group sends `?v=<variant>` (and optionally
 * `?area=<town-slug>`) so the H1 repeats what the searcher typed. Unknown values
 * fall back to the default heading, so a bad URL never shows a broken one.
 *
 * Every claim here is one the site already makes elsewhere (Checkatrade score,
 * guarantees, process) or comes from the client's brief. There are no price
 * figures on purpose: Adam's prices vary too much by job, so the line under the
 * CTAs says what size of job we take on and the form's budget question does
 * the filtering.
 */

import { reviewsByTag, type ReviewTag } from "@/lib/site";

export type LandingImage = { src: string; alt: string };

export type LandingVariant = {
  eyebrow: string;
  /** `{area}` is replaced with the town, or "Cheshire & South Manchester". */
  h1: string;
  /** Pre-selects the project dropdown when the ad group is that specific. */
  project?: string;
};

export type LandingPage = {
  slug: string;
  /** Campaign name, sent with the enquiry so Adam can see where it came from. */
  campaign: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** One line under the CTAs that sets the size of job we take on (no prices: they vary too much by job). */
  priceLine: string;
  variants: Record<string, LandingVariant>;
  /** First line of the WhatsApp message, pre-filled for the visitor. */
  whatsappText: string;
  heroImage?: LandingImage;
  /** Shown in place of `heroImage`, straight under the headline. */
  heroBeforeAfter?: { before: LandingImage; after: LandingImage };
  formTitle: string;
  projectOptions: readonly string[];
  budgetOptions: readonly string[];
  /** A card shows one photo, or a before/after pair of the same job. */
  services: {
    title: string;
    body: string;
    image?: LandingImage;
    beforeAfter?: { before: LandingImage; after: LandingImage };
  }[];
  beforeAfter?: { before: LandingImage; after: LandingImage; caption: string };
  goodFit: string[];
  notFit: string[];
  process: { title: string; body: string }[];
  /** Which genuine reviews to show — see `landingReviews()`. */
  reviewTag: ReviewTag;
  faqs: { q: string; a: string }[];
};

/**
 * The towns the ads target (see the Ads plan). Narrower than `towns` in
 * `site.ts`, which still lists Wirral/Formby for organic search.
 */
export const landingTowns = [
  "Wilmslow",
  "Alderley Edge",
  "Prestbury",
  "Knutsford",
  "Hale",
  "Hale Barns",
  "Bowdon",
  "Altrincham",
  "Didsbury",
  "Bramhall",
  "Cheadle Hulme",
  "Poynton",
  "Macclesfield",
  "Lymm",
  "Stockton Heath",
  "Tarporley",
  "Chester",
] as const;

export const defaultArea = "Cheshire & South Manchester";

/** `?area=alderley-edge` → "Alderley Edge"; anything else → null. */
export function townFromParam(value: string | null): string | null {
  if (!value) return null;
  const wanted = value.trim().toLowerCase().replace(/[\s_+]+/g, "-");
  return (
    landingTowns.find((town) => town.toLowerCase().replace(/\s+/g, "-") === wanted) ??
    null
  );
}

const notSureBudget = "Not sure yet";

/** Shared across all three pages: who we don't work for. */
const commonNotFit = [
  "Labour-only, subcontract or price work for other trades",
  "Supplying materials, or advice for a DIY job",
  "Jobs, apprenticeships or training",
  "Work in Wales, or west of Chester",
];

export const landingPages: LandingPage[] = [
  {
    slug: "rendering",
    campaign: "Rendering",
    metaTitle: "Silicone & Monocouche Render — Free Survey",
    metaDescription:
      "Specialist silicone and monocouche rendering for extensions, new builds and whole-house re-renders across Cheshire and South Manchester. Rated 9.94/10 on Checkatrade.",
    eyebrow: "Silicone & monocouche render",
    h1: "Silicone render for new extensions and whole-house re-renders",
    intro:
      "A specialist rendering team, not a general builder. We survey your home, put the right system in writing, and finish each wall in one go so there are no joins.",
    priceLine: "We specialise in whole elevations and whole houses, not small repairs.",
    variants: {
      silicone: {
        eyebrow: "Silicone render · K Rend · Weber · Parex",
        h1: "Silicone render specialists in {area}",
      },
      extension: {
        eyebrow: "Render for extensions & new builds",
        h1: "Rendering for new extensions in {area}",
        project: "Render a new extension or new build",
      },
      rerender: {
        eyebrow: "Whole-house & front-of-house re-render",
        h1: "Re-render your house in {area}",
        project: "Re-render the whole house",
      },
      front: {
        eyebrow: "Front-of-house re-render",
        h1: "Re-render the front of your house in {area}",
        project: "Re-render the front of the house",
      },
      pebbledash: {
        eyebrow: "Pebbledash removal & re-render",
        h1: "Pebbledash removal and re-rendering in {area}",
        project: "Remove pebbledash and re-render",
      },
      monocouche: {
        eyebrow: "One-coat, through-coloured render",
        h1: "Monocouche render in {area}",
      },
      town: {
        eyebrow: "Silicone & monocouche render",
        h1: "House rendering in {area}",
      },
    },
    whatsappText: "Hi, I'm looking at rendering for my house. Here's a photo:",
    heroBeforeAfter: {
      before: {
        src: "/images/landing/new-build-before.jpg",
        alt: "Large contemporary house under full scaffold, its blockwork not yet rendered",
      },
      after: {
        src: "/images/landing/new-build-after.jpg",
        alt: "The same house finished in off-white render with dark grey cladding and a stone chimney",
      },
    },
    formTitle: "Book a free rendering survey",
    projectOptions: [
      "Render a new extension or new build",
      "Re-render the whole house",
      "Re-render the front of the house",
      "Remove pebbledash and re-render",
      "Something else",
    ],
    budgetOptions: [
      "£3,000 – £6,000",
      "£6,000 – £12,000",
      "£12,000+",
      "Under £3,000",
      notSureBudget,
    ],
    services: [
      {
        title: "New extensions",
        body: "Silicone or monocouche on new blockwork, matched to the original house so the extension reads as one with it. Clean, sharp edges round every window and door.",
        beforeAfter: {
          before: {
            src: "/images/landing/extension-before.jpg",
            alt: "Single-storey rear extension in bare blockwork before rendering",
          },
          after: {
            src: "/images/landing/extension-after.jpg",
            alt: "The same extension rendered in white above a dark brick plinth",
          },
        },
      },
      {
        title: "Front-of-house and whole-house re-render",
        body: "Tired brick, pebbledash, spar dash or cracked cement render covered or replaced with a through-coloured system, in a colour you choose from physical samples.",
        beforeAfter: {
          before: {
            src: "/images/landing/front-rerender-before.jpg",
            alt: "Detached red brick house with bay windows before rendering",
          },
          after: {
            src: "/images/landing/front-rerender-after.jpg",
            alt: "The same house rendered in white, with the bays and windows picked out in dark grey",
          },
        },
      },
      {
        title: "New builds and self-builds",
        body: "Silicone or monocouche on new blockwork, worked around scaffold and the rest of the build programme. Crisp corners, reveals and junctions with cladding and glazing.",
        image: {
          src: "/images/landing/new-build-scaffold.jpg",
          alt: "Contemporary new build under scaffold, ready for render, seen across the garden",
        },
      },
    ],
    goodFit: [
      "You own your home and want whole elevations or the whole house rendered",
      "You've built, or are building, an extension that needs to match the house",
      "You'd rather it was done properly once, with a guarantee behind it",
      "You're in Cheshire or South Manchester, as far west as Chester",
    ],
    notFit: ["Patch repairs, small cracks or a single small wall", ...commonNotFit],
    process: [
      {
        title: "Survey and written quote",
        body: "We visit, check the walls, measure up and talk through colours. You get an itemised quote with the system specified and scaffold included.",
      },
      {
        title: "Scaffold and preparation",
        body: "Your property is protected, old render or pebbledash comes off where needed, and beads and bell casts are set out.",
      },
      {
        title: "Basecoat and mesh",
        body: "Reinforcing mesh is bedded into the basecoat, with extra mesh across window and door corners, where cracks usually start.",
      },
      {
        title: "Topcoat and handover",
        body: "The through-coloured topcoat goes on one elevation at a time. We walk round it with you before the scaffold comes down.",
      },
    ],
    reviewTag: "render",
    faqs: [
      {
        q: "How much does silicone render cost?",
        a: "It depends on the size of the walls, how much old render or pebbledash comes off, and access. Every job is different, so we price it properly after a free survey. Every quote is written, itemised and includes scaffold, so the price you agree is the price you pay.",
      },
      {
        q: "Silicone or monocouche: which should I choose?",
        a: "Both are through-coloured, so there's nothing to repaint. Silicone is a thin-coat system that resists cracking and stays cleaner, which suits re-rendering existing homes. Monocouche is a thicker one-coat render that works well on new blockwork. We'll recommend one at the survey and explain why.",
      },
      {
        q: "Can you render in winter?",
        a: "Render goes on above 5°C and rising, out of frost, so we watch the forecast and won't rush a coat. Winter is a good time to have the survey done and book a spring start.",
      },
      {
        q: "How long does it take?",
        a: "Around 5 to 10 working days for a typical semi-detached house, including scaffold, depending on the weather. Extensions are often quicker.",
      },
      {
        q: "What guarantee do I get?",
        a: "The systems we install carry a manufacturer system guarantee, typically 20 to 25 years, alongside our own workmanship guarantee.",
      },
      {
        q: "My builder is doing the extension. Can you still render it?",
        a: "Yes. We quote you directly for the render and fit around your builder's programme. We don't work as a labour-only subcontractor.",
      },
      {
        q: "Do you do small repairs?",
        a: "No. We focus on whole elevations and whole houses, where a specialist makes the biggest difference. For a patch or a small crack, a local general builder will be quicker and cheaper.",
      },
    ],
  },
  {
    slug: "walls",
    campaign: "Walls",
    metaTitle: "Garden, Boundary & Entrance Walls — Free Survey",
    metaDescription:
      "Substantial brick garden, boundary and entrance walls with gate pillars, built on proper foundations across Cheshire and South Manchester. Rated 9.94/10 on Checkatrade.",
    eyebrow: "Garden, boundary & entrance walls",
    h1: "Brick entrance walls, pillars and boundary walls, built to last",
    intro:
      "Walls that set off the front of your home, built on proper foundations with bricks matched to the house. Designed with you and built by our own bricklayers.",
    priceLine: "We specialise in substantial new walls, not small repairs.",
    variants: {
      entrance: {
        eyebrow: "Entrance walls & gate pillars",
        h1: "Brick entrance walls and gate pillars in {area}",
        project: "Entrance walls and gate pillars",
      },
      boundary: {
        eyebrow: "Garden & boundary walls",
        h1: "Garden and boundary wall builders in {area}",
        project: "Front boundary wall",
      },
      retaining: {
        eyebrow: "Feature & retaining walls",
        h1: "Retaining and feature walls in {area}",
        project: "Retaining or feature wall",
      },
      town: {
        eyebrow: "Garden, boundary & entrance walls",
        h1: "Brick walls and gate pillars in {area}",
      },
    },
    whatsappText: "Hi, I'm thinking about a new wall at my house. Here's a photo:",
    heroImage: {
      src: "/images/landing/boundary-walls-finished.jpg",
      alt: "New stone-faced house enclosed by rendered boundary walls with stone copings",
    },
    formTitle: "Book a free wall survey",
    projectOptions: [
      "Entrance walls and gate pillars",
      "Front boundary wall",
      "Garden wall",
      "Retaining or feature wall",
      "Something else",
    ],
    budgetOptions: [
      "£5,000 – £10,000",
      "£10,000 – £20,000",
      "£20,000+",
      "Under £5,000",
      notSureBudget,
    ],
    services: [
      {
        title: "Entrance walls and gate pillars",
        body: "Driveway entrances with brick piers sized for your gates, capped and coped to suit the house, and built ready for gate hanging.",
        image: {
          src: "/images/gallery/front-boundary-wall.jpg",
          alt: "New red brick front boundary wall built along a street",
        },
      },
      {
        title: "Front and boundary walls",
        body: "Long runs of brickwork on proper concrete foundations, with movement joints where they're needed and bricks matched to your house.",
        image: {
          src: "/images/services/brickwork-garden-wall.jpg",
          alt: "Newly built red brick garden wall with a brick-on-edge coping and neatly struck joints",
        },
      },
      {
        title: "Feature and retaining walls",
        body: "Curved, rendered and retaining walls that shape a garden, built to hold back the ground behind them, not just look the part.",
        image: {
          src: "/images/gallery/rendered-garden-wall.jpg",
          alt: "Garden wall finished in smooth render, returning into a stone-clad pier beside a sandstone patio",
        },
      },
    ],
    beforeAfter: {
      before: {
        src: "/images/landing/boundary-walls-before.jpg",
        alt: "New blockwork boundary walls and piers around the garden of a stone-faced new build",
      },
      after: {
        src: "/images/landing/boundary-walls-rendered.jpg",
        alt: "The same boundary walls and piers rendered, ready for copings",
      },
      caption: "Boundary walls and piers built in blockwork, then rendered to suit the house",
    },
    goodFit: [
      "You want a new entrance, boundary or garden wall built from the ground up",
      "You care how it looks from the road in ten years, not just this summer",
      "You'd like one firm to design, build and finish it, including any render",
      "You're in Cheshire or South Manchester, as far west as Chester",
    ],
    notFit: [
      "Repointing, replacing a few bricks or patching an existing wall",
      "Fencing, sleepers, gabions, drystone or block paving",
      ...commonNotFit,
    ],
    process: [
      {
        title: "Survey and design",
        body: "We look at the ground, the levels and your house, then agree the line, height, brick, coping and pillar sizes with you.",
      },
      {
        title: "Written quote",
        body: "An itemised quote covering foundations, materials, brickwork and making good, so you know exactly what's included.",
      },
      {
        title: "Foundations and build",
        body: "Old walls are taken down and cleared, footings dug and poured, then the brickwork goes up with joints struck neatly as we go.",
      },
      {
        title: "Copings and finish",
        body: "Copings and caps set, brickwork cleaned down, and the site left tidy. We walk it with you before we leave.",
      },
    ],
    reviewTag: "brickwork",
    faqs: [
      {
        q: "How much does a new entrance or boundary wall cost?",
        a: "It depends on length, height, foundations, the brick you choose and how many pillars there are, so we price each one after a free survey. You'll get a written, itemised quote after the survey.",
      },
      {
        q: "Do I need planning permission?",
        a: "Usually not for a wall up to 1 metre beside a road, or 2 metres elsewhere, unless the house is listed or in a conservation area. We'll flag it at the survey if it looks like you might.",
      },
      {
        q: "Can you match the bricks on my house?",
        a: "In most cases, yes. We'll bring samples to compare against the house so you can choose the brick and mortar colour before anything is ordered.",
      },
      {
        q: "Will you hang the gates?",
        a: "We build the pillars to suit your gates and can work with your gate maker on sizes and fixings. Supplying and hanging the gates themselves is usually done by them.",
      },
      {
        q: "Do you repair or repoint existing walls?",
        a: "Not as a standalone job. We focus on new and rebuilt walls. For a patch or repointing, a local general builder will be quicker and cheaper.",
      },
    ],
  },
  {
    slug: "plastering",
    campaign: "Plastering",
    metaTitle: "Full-House Plastering & Skimming — Free Survey",
    metaDescription:
      "Whole-house skims, replastering and extension plastering for homeowners across Cheshire and South Manchester. Rated 9.94/10 on Checkatrade.",
    eyebrow: "Whole-house plastering & skimming",
    h1: "Full-house skims and replastering, done in one clean run",
    intro:
      "For renovations, new extensions and whole floors. Our own plasterers, a plan agreed up front, dust kept down, and walls left ready to decorate.",
    priceLine: "We specialise in whole houses, whole floors and extensions, not small repairs.",
    variants: {
      fullhouse: {
        eyebrow: "Whole-house skim & replaster",
        h1: "Full-house skim and replastering in {area}",
        project: "Skim or replaster the whole house",
      },
      extension: {
        eyebrow: "Extension plastering",
        h1: "Plastering for new extensions in {area}",
        project: "A new extension (dry lining and skim)",
      },
      rooms: {
        eyebrow: "Whole floors & several rooms",
        h1: "Plastering whole floors and several rooms in {area}",
        project: "Several rooms or a whole floor",
      },
      replaster: {
        eyebrow: "Full house replaster",
        h1: "House replastering in {area}",
        project: "Skim or replaster the whole house",
      },
      town: {
        eyebrow: "Whole-house plastering & skimming",
        h1: "Plastering and skimming in {area}",
      },
    },
    whatsappText: "Hi, I'm looking for a quote for plastering at my house. Here's a photo:",
    heroImage: {
      src: "/images/landing/roof-lantern-plastered.jpg",
      alt: "Vaulted extension ceiling plastered around a large roof lantern",
    },
    formTitle: "Book a free plastering survey",
    projectOptions: [
      "Skim or replaster the whole house",
      "Several rooms or a whole floor",
      "A new extension (dry lining and skim)",
      "Something else",
    ],
    budgetOptions: [
      "£2,000 – £5,000",
      "£5,000 – £10,000",
      "£10,000+",
      "Under £2,000",
      notSureBudget,
    ],
    services: [
      {
        title: "Whole-house skim",
        body: "Every wall and ceiling skimmed in one programme, room by room, so the house is back to normal as quickly as possible.",
        image: {
          src: "/images/landing/full-house-skim.jpg",
          alt: "Large open-plan room freshly skimmed throughout, walls and ceiling",
        },
      },
      {
        title: "Full replaster",
        body: "Old or blown plaster hacked off back to brick and replaced, for renovations where the existing walls can't be saved.",
        image: {
          src: "/images/landing/open-plan-skim.jpg",
          alt: "Open-plan space with exposed beams and a roof lantern, plastered and drying out",
        },
      },
      {
        title: "Extensions and new builds",
        body: "Dry lining or bonding and skim on new blockwork, coordinated with your builder so we're in as soon as first fix is done.",
        beforeAfter: {
          before: {
            src: "/images/landing/extension-plaster-before.jpg",
            alt: "Rear extension with boarded ceiling and bare blockwork walls before plastering",
          },
          after: {
            src: "/images/landing/extension-plaster-after.jpg",
            alt: "The same extension plastered throughout, with roof lanterns and bifold doors",
          },
        },
      },
    ],
    goodFit: [
      "You're renovating and want a whole house or whole floor plastered",
      "You have a new extension that needs lining and skimming",
      "You want it done cleanly, to a programme, ready for decorating",
      "You're in Cheshire or South Manchester, as far west as Chester",
    ],
    notFit: [
      "Patching, a single ceiling, cracks or artex removal on its own",
      ...commonNotFit,
    ],
    process: [
      {
        title: "Survey and written quote",
        body: "We walk the house with you, check the existing plaster and agree what's skimmed, what's replastered and in what order.",
      },
      {
        title: "Protection",
        body: "Floors, stairs and anything staying in the room are sheeted, and we agree which rooms you can keep using.",
      },
      {
        title: "Plastering",
        body: "Beads set, walls bonded or boarded where needed, then skimmed room by room to a flat, even finish.",
      },
      {
        title: "Clean up and handover",
        body: "We clear up every day and walk the house with you at the end, so it's ready for drying out and decorating.",
      },
    ],
    reviewTag: "plastering",
    faqs: [
      {
        q: "How much does it cost to skim a whole house?",
        a: "It depends on the number of rooms, ceilings and how much of the old plaster needs to come off, so we price each job after a free survey. You'll get a written, itemised quote after the survey.",
      },
      {
        q: "How long will it take?",
        a: "It depends on the size of the house and whether it's a skim or a full replaster. We'll give you a room-by-room programme with the quote, so you know which rooms are out of use and when.",
      },
      {
        q: "Can we stay in the house?",
        a: "Usually, yes. We work through the house in an agreed order so you always have somewhere to live, and we sheet and clean up daily.",
      },
      {
        q: "Do you do single rooms or small repairs?",
        a: "We focus on whole houses, whole floors and extensions. For a single ceiling or patch repair, a local plasterer will be quicker and cheaper.",
      },
    ],
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((page) => page.slug === slug);
}

/** Every project and budget option across the pages — the API's allow-list. */
export const landingProjectOptions = [
  ...new Set(landingPages.flatMap((page) => page.projectOptions)),
];
export const landingBudgetOptions = [
  ...new Set(landingPages.flatMap((page) => page.budgetOptions)),
];

/**
 * Genuine reviews for a landing page, limited to jobs inside the area the ads
 * target (Cheshire, South Manchester and Chester) so a Wirral, Liverpool or
 * North Wales postcode never sits under a "Cheshire & South Manchester"
 * heading. Google reviews carry no postcode and are kept.
 */
const TARGET_POSTCODE = /^(SK\d|WA\d|M\d|CH[1-4]$)/;

export function landingReviews(tag: ReviewTag, count = 3) {
  return reviewsByTag(tag)
    .filter((review) => !review.postcode || TARGET_POSTCODE.test(review.postcode))
    .slice(0, count);
}

/**
 * Soft lead qualification for the ads pages.
 *
 * Nobody is blocked: an enquiry outside the brief still reaches Adam. But the
 * form shows a gentle note while it's being filled in, the email is flagged,
 * and the Google Ads conversion (`generate_lead`) is only sent for enquiries
 * that fit, so automated bidding learns to find more of the right ones rather
 * than more of any.
 */
export type LeadFitIssue = "outside-area" | "small-budget";

export const leadFitLabels: Record<LeadFitIssue, string> = {
  "outside-area": "Postcode outside the area the ads target",
  "small-budget": "Budget below our usual project size",
};

/**
 * Outward codes for Cheshire, South Manchester and Chester. Wide on purpose
 * (all of SK, WA, CW and M) so a genuine local enquiry is never told it's out
 * of area; it's Wirral (CH41+), Wales (LL, CH5–CH8), Liverpool and beyond that
 * get the note.
 */
const IN_AREA_OUTWARD = /^(?:(?:SK|WA|CW|M)\d{1,2}[A-Z]?|CH[1-4])$/;

/** "sk9 5ab" → "SK9"; a bare outward code works too. Null if it isn't one. */
export function outwardCode(postcode: string): string | null {
  const compact = postcode.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const match = compact.match(/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})?$/);
  return match ? match[1] : null;
}

export function leadFitIssues({
  postcode,
  budget,
}: {
  postcode: string;
  budget: string;
}): LeadFitIssue[] {
  const issues: LeadFitIssue[] = [];
  const outward = outwardCode(postcode);
  if (outward && !IN_AREA_OUTWARD.test(outward)) issues.push("outside-area");
  if (budget.trim().toLowerCase().startsWith("under ")) issues.push("small-budget");
  return issues;
}
