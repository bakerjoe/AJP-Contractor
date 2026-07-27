/**
 * Content for the individual service pages.
 *
 * Kept as data (rather than inline JSX) so each page file is a short, readable
 * outline, the copy is reviewable in one place by the client, and the heading
 * hierarchy stays uniform across every service page.
 *
 * Adding a service = add an entry here + a `page.tsx` that reads it. The slug
 * is also what `app/sitemap.ts` uses, so new pages appear in the sitemap
 * automatically.
 */

import { reviewsByTag, type ReviewTag } from "@/lib/site";

export type ServicePage = {
  slug: string;
  /** H1 and the name used in schema.org markup. */
  name: string;
  /** Short label for breadcrumbs, cards and cross-links. */
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  overview: { heading: string; paragraphs: string[] };
  benefits: { title: string; body: string }[];
  benefitsHeading: string;
  suitedToHeading: string;
  suitedTo: string[];
  specs: { label: string; value: string }[];
  process: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  /**
   * Card photograph, used on the services hub and in the cross-link block at
   * the foot of every other service page. Landscape.
   */
  card: ServiceImage;
  /**
   * The three photographs on the service page, in the order they appear:
   * portrait (4:5) beside the overview, wide (16:10) below it, then landscape
   * (4:3) beside "is it right for you?". Orientation matters — the frames crop.
   */
  gallery: [ServiceImage, ServiceImage, ServiceImage];
  /**
   * Which genuine reviews to surface on this page. Customers write "rendering"
   * rather than naming a system, so all three render pages share the `render`
   * tag — see `reviewsByTag` in `lib/site.ts`.
   */
  reviewTag: ReviewTag;
};

/** Alt text is descriptive rather than keyword-stuffed: it's read aloud. */
export type ServiceImage = { src: string; alt: string };

export const servicePages: ServicePage[] = [
  {
    slug: "silicone-render",
    name: "Silicone Render",
    shortName: "Silicone render",
    metaTitle: "Silicone Render Cheshire & South Manchester",
    metaDescription:
      "Specialist silicone render installers covering Cheshire, South Manchester, Wirral, Liverpool and Chester. Breathable, water-repellent, crack-resistant thin-coat systems with a detailed written quotation.",
    keywords: [
      "silicone render",
      "silicone render Cheshire",
      "silicone rendering South Manchester",
      "thin coat render",
      "K Rend silicone",
      "house rendering North West",
    ],
    eyebrow: "Rendering",
    h1: "Silicone render",
    intro:
      "A flexible, water-repellent thin-coat system that keeps its colour and stays cleaner for longer. Our most popular finish for re-rendering existing homes across Cheshire and South Manchester.",
    overview: {
      heading: "What silicone render is",
      paragraphs: [
        "Silicone render is a modern thin-coat system. Rather than a single thick layer of sand and cement, it is built up from a polymer-modified basecoat with a reinforcing mesh embedded into it, a primer, and a through-coloured silicone topcoat applied at roughly 1.5mm.",
        "The mesh is the part that matters most. It spreads movement across the whole elevation instead of letting it concentrate in one spot, which is why silicone systems resist the hairline cracking that older cement renders are prone to — particularly around window and door openings.",
        "The silicone in the topcoat makes the surface hydrophobic: rain beads and runs off rather than soaking in, carrying surface dirt with it. At the same time the finish stays vapour-permeable, so moisture inside the wall can still escape. That combination — repels water, still breathes — is what makes it such a good fit for exposed North West weather.",
        "Because the colour runs all the way through the topcoat, there is no paint film to flake or fade. A silicone render finish is designed to be left alone rather than repainted every few years.",
      ],
    },
    benefitsHeading: "Why homeowners choose silicone",
    benefits: [
      {
        title: "Crack resistant",
        body: "The mesh-reinforced basecoat absorbs normal building movement, so the finish doesn't map out the joints beneath it or craze around openings.",
      },
      {
        title: "Breathable and water repellent",
        body: "Rain is shed at the surface while water vapour can still pass out of the wall — the walls stay drier without trapping moisture inside them.",
      },
      {
        title: "Self-cleaning finish",
        body: "Because water beads and runs, rainfall takes surface dirt and atmospheric grime with it. Elevations stay noticeably cleaner than painted render.",
      },
      {
        title: "Colour that lasts",
        body: "Through-coloured to your chosen shade with UV-stable pigments. Nothing to repaint, nothing to peel.",
      },
      {
        title: "Low maintenance",
        body: "An occasional rinse is usually all it needs. Manufacturer guarantees on the systems we use typically run 20–25 years.",
      },
      {
        title: "Works over insulation",
        body: "The same system can be applied over external wall insulation where you want to improve thermal performance at the same time.",
      },
    ],
    suitedToHeading: "Silicone render suits",
    suitedTo: [
      "Tired pebbledash or spar dash you want removed and replaced",
      "Existing sand and cement render that has cracked or blown",
      "Homes being repainted every few years that you'd rather leave alone",
      "Properties on exposed or coastal plots facing driving rain",
      "Extensions where the new work needs to read as one with the original house",
      "Solid-wall properties being wrapped in external wall insulation",
    ],
    specs: [
      {
        label: "System build-up",
        value: "Adhesive/basecoat with embedded reinforcing mesh, primer coat, then a through-coloured silicone topcoat.",
      },
      {
        label: "Topcoat thickness",
        value: "Typically 1.5mm grain. 1mm and 2mm grains are available where a finer or coarser texture is wanted.",
      },
      {
        label: "Finish options",
        value: "Scraped/textured as standard. Brick-effect and ashlar detailing available on request.",
      },
      {
        label: "Colours",
        value: "Full manufacturer colour range, including BS and RAL matches. We'll get you physical samples before anything is ordered.",
      },
      {
        label: "Suitable substrates",
        value: "Brick, block, existing sound render, and external wall insulation boards.",
      },
      {
        label: "Typical duration",
        value: "Around 5–10 working days for a standard semi-detached house, weather depending, including scaffold.",
      },
      {
        label: "Weather requirements",
        value: "Applied above 5°C and rising, out of direct frost. We monitor the forecast and won't rush a coat on in the wrong conditions.",
      },
      {
        label: "Guarantee",
        value: "Manufacturer system guarantee (typically 20–25 years) alongside our own workmanship guarantee.",
      },
    ],
    process: [
      {
        title: "Survey and quotation",
        body: "We visit, check the condition of the existing walls, measure up and talk through colours and finishes. You receive a detailed written quotation with the system specified.",
      },
      {
        title: "Scaffold and preparation",
        body: "Scaffold goes up and the property is protected. Old render or pebbledash is removed where needed, and beads, stop ends and bell casts are set out.",
      },
      {
        title: "Basecoat and mesh",
        body: "The basecoat is applied and the reinforcing mesh is bedded into it, with extra patches diagonally across window and door corners. It's then levelled and left to cure.",
      },
      {
        title: "Primer and topcoat",
        body: "A tinted primer goes on, followed by the silicone topcoat, worked and floated to an even texture. We finish elevation by elevation so there are no joins mid-wall.",
      },
    ],
    faqs: [
      {
        q: "How long does silicone render last?",
        a: "A correctly installed silicone system should last 20–25 years or more before it needs any real attention. The systems we install carry manufacturer guarantees in that range, and because the colour is through the topcoat there is no repainting cycle in the meantime.",
      },
      {
        q: "Can silicone render be applied over pebbledash?",
        a: "Sometimes, but only if the existing pebbledash is completely sound and well bonded to the wall behind it. In most cases we'd recommend removing it — it costs more up front, but it's the honest answer, because rendering over a failing surface simply passes the problem on. We'll tell you which situation you're in when we survey.",
      },
      {
        q: "Is silicone render better than monocouche?",
        a: "They're different tools. Silicone is more flexible and more water-repellent, which makes it the better choice for re-rendering an existing house that may move slightly or has a mixed substrate. Monocouche is a thicker, more traditional cement-based system that works very well on new blockwork. On a new build or extension we often recommend monocouche; on a re-render, usually silicone.",
      },
      {
        q: "Does silicone render stop damp?",
        a: "It will stop wind-driven rain being absorbed through the outer face of the wall, which is a common cause of damp patches on exposed elevations. It is not a fix for rising damp or for a leak, and any renderer who tells you otherwise isn't being straight with you. If we think the cause is something else, we'll say so.",
      },
      {
        q: "What colours can I have?",
        a: "The full manufacturer range, which covers several hundred shades including BS and RAL matches. Greys, off-whites and warm stone tones are the most requested locally. We'll get physical samples to you before anything is ordered — colours read very differently on a wall than on a chart.",
      },
      {
        q: "Do I need scaffolding?",
        a: "For anything above single storey, yes. Scaffold is included and itemised in our quotation so there are no surprises later, and we arrange it as part of the job.",
      },
    ],
    card: {
      src: "/images/services/silicone-render-card.jpg",
      alt: "Bungalow and rear extension finished in pale grey silicone render",
    },
    gallery: [
      {
        src: "/images/services/silicone-render-full-house.jpg",
        alt: "Semi-detached house re-rendered in pale green silicone render above the original red brick plinth",
      },
      {
        src: "/images/services/silicone-render-bungalow.jpg",
        alt: "Corner of a bungalow finished in off-white silicone render, with bi-fold doors and white uPVC windows",
      },
      {
        src: "/images/services/silicone-render-extension.jpg",
        alt: "Single-storey extension in pale silicone render, showing the clean bell-cast detail at the base",
      },
    ],
    reviewTag: "render",
  },

  {
    slug: "monocouche-render",
    name: "Monocouche Render",
    shortName: "Monocouche render",
    metaTitle: "Monocouche Render Cheshire & North West",
    metaDescription:
      "Monocouche render specialists for new builds, extensions and self-builds across Cheshire, South Manchester, Chester and the Wirral. Through-coloured one-coat render, applied and scraped by hand.",
    keywords: [
      "monocouche render",
      "monocouche render Cheshire",
      "one coat render",
      "through coloured render",
      "new build rendering",
      "scraped render finish",
    ],
    eyebrow: "Rendering",
    h1: "Monocouche render",
    intro:
      "A through-coloured, one-coat cement render with a hand-scraped finish. Hard-wearing, self-coloured and the system we most often recommend for new builds, extensions and self-build projects.",
    overview: {
      heading: "What monocouche render is",
      paragraphs: [
        "Monocouche means \"single layer\". It is a factory-blended, through-coloured cement render applied in one application — in practice two passes on the same day building up to around 15–20mm — rather than the separate scratch, float and finish coats of a traditional render.",
        "Once it has set to the right firmness, usually the following day, the surface is scraped back by hand with a scratching tool. That removes the outer skin and exposes an even, fine-grained texture beneath. The timing of the scrape is where the skill sits: too early and it tears, too late and it fights you. It is genuinely a matter of judgement and experience.",
        "Because the pigment is mixed through the whole thickness rather than sitting on top, the colour doesn't wear off. Chips and scuffs show the same colour underneath. There is no paint layer and no repainting cycle.",
        "It is a thicker, harder, more traditional finish than silicone — closer in character to the cement renders it replaced, with the practical advantage of arriving pre-coloured.",
      ],
    },
    benefitsHeading: "Why specify monocouche",
    benefits: [
      {
        title: "Coloured all the way through",
        body: "No paint film to flake, fade or need redoing. A knock shows the same colour underneath rather than a bare patch.",
      },
      {
        title: "Applied in one visit",
        body: "One application rather than three separate coats, which means less time on site and a shorter scaffold hire than a traditional render.",
      },
      {
        title: "Hard wearing",
        body: "A thick, dense cement-based finish that stands up well to knocks and to weather at ground level.",
      },
      {
        title: "Consistent, factory-blended mix",
        body: "Batch-controlled at the factory, so the colour and strength are the same across every elevation — no site-mixing variation.",
      },
      {
        title: "Breathable",
        body: "Vapour-permeable, allowing moisture to move out of new blockwork as the building dries rather than trapping it in.",
      },
      {
        title: "Clean, contemporary look",
        body: "The scraped texture is uniform and understated. It sits well on modern architecture and on traditional detailing alike.",
      },
    ],
    suitedToHeading: "Monocouche suits",
    suitedTo: [
      "New build houses and developments on fresh blockwork",
      "Single and two-storey extensions being rendered from scratch",
      "Self-build projects where the finish is specified up front",
      "Garages, outbuildings and annexes",
      "Projects where a hard-wearing, low-maintenance finish is a priority",
      "Any job where the client wants the colour built in rather than painted on",
    ],
    specs: [
      {
        label: "System build-up",
        value: "Single through-coloured render applied in two passes on the same day, scraped back by hand once cured.",
      },
      {
        label: "Applied thickness",
        value: "Typically 15–20mm depending on the manufacturer's specification and the substrate.",
      },
      {
        label: "Finish options",
        value: "Scraped as standard. Ashlar cut lines and brick-effect detailing available where the design calls for it.",
      },
      {
        label: "Colours",
        value: "Full manufacturer range of through-body colours. Samples supplied before we order.",
      },
      {
        label: "Suitable substrates",
        value: "New and sound blockwork and brickwork. Not intended for application over existing render.",
      },
      {
        label: "Typical duration",
        value: "Around 4–8 working days on a standard extension or new build, weather depending, plus scaffold.",
      },
      {
        label: "Weather requirements",
        value: "Applied above 5°C, out of frost and out of strong direct sun, which can pull the moisture out too quickly and affect the scrape.",
      },
      {
        label: "Beads and detailing",
        value: "Stainless or PVC bell cast, stop and corner beads set out before application, with movement joints where the design requires them.",
      },
    ],
    process: [
      {
        title: "Survey and specification",
        body: "We check the substrate is suitable, agree the colour and texture, and issue a detailed written quotation naming the exact system to be used.",
      },
      {
        title: "Preparation and beads",
        body: "Scaffold up, openings and ground protected, then bell cast, corner and stop beads are set out true — this is what gives the finished elevation its clean lines.",
      },
      {
        title: "Application",
        body: "The render is applied in two passes on the same day to full thickness, then ruled off flat and left to cure.",
      },
      {
        title: "Scraping and finishing",
        body: "Once it reaches the right firmness the surface is scraped back by hand to an even texture, beads are cleaned off and the site is left tidy.",
      },
    ],
    faqs: [
      {
        q: "What is the difference between monocouche and silicone render?",
        a: "Monocouche is a thick (15–20mm), through-coloured cement render scraped back by hand. Silicone is a thin-coat system (around 1.5mm) over a mesh-reinforced basecoat. Monocouche is harder and more traditional; silicone is more flexible and more water-repellent. For new blockwork we usually recommend monocouche. For re-rendering an existing house, usually silicone.",
      },
      {
        q: "Can monocouche be applied to an existing rendered house?",
        a: "Generally no. Monocouche is designed to bond to bare masonry, not to sit on top of an existing render. If you're re-rendering, either the old render comes off first or a thin-coat silicone system is the more sensible route. We'll advise honestly once we've seen the property.",
      },
      {
        q: "Does monocouche render crack?",
        a: "It can develop fine shrinkage cracking if it's applied too thin, in the wrong weather, or without movement joints where the structure needs them. Applied to specification with the beads and joints set out properly, it performs very well. Most of the cracked monocouche we're called out to look at comes down to detailing that was skipped.",
      },
      {
        q: "Does it ever need painting?",
        a: "No — that's the point of it. The colour is through the full thickness. Some owners choose to paint it years later for a colour change, but nothing about the system requires it.",
      },
      {
        q: "How soon after the blockwork can it be rendered?",
        a: "New blockwork needs time to dry and to complete most of its initial shrinkage — usually a few weeks depending on the season and the weather. Rendering too early is one of the more common causes of cracking, so we'd rather wait than rush it.",
      },
      {
        q: "Can you match monocouche to an existing extension or neighbouring house?",
        a: "We can get close using the manufacturer colour range, and we'll always get physical samples to you first. An exact match to weathered render is rarely achievable — being upfront about that at quotation stage saves disappointment at the end.",
      },
    ],
    card: {
      src: "/images/services/monocouche-render-card.jpg",
      alt: "Bungalow finished in cream monocouche render, with a stone-clad chimney breast left exposed",
    },
    gallery: [
      {
        src: "/images/services/monocouche-render-extension.jpg",
        alt: "Single-storey extension finished in cream monocouche render against a dark grey front door",
      },
      {
        src: "/images/services/monocouche-render-bungalow.jpg",
        alt: "Front elevation of a bungalow in cream monocouche render, with the stone chimney and brick plinth left exposed",
      },
      {
        src: "/images/services/monocouche-render-new-build.jpg",
        alt: "New build in white monocouche render, showing the crisp arris at the corner of the gable",
      },
    ],
    reviewTag: "render",
  },

  {
    slug: "smooth-render",
    name: "Traditional Smooth Render",
    shortName: "Smooth render",
    metaTitle: "Smooth Render & Sand and Cement Rendering Cheshire",
    metaDescription:
      "Traditional smooth sand and cement rendering across Cheshire, South Manchester, Liverpool and the Wirral. Hand-floated flat finishes for period properties, repairs and painted elevations.",
    keywords: [
      "smooth render",
      "sand and cement render",
      "traditional rendering",
      "smooth render Cheshire",
      "render repairs",
      "period property rendering",
    ],
    eyebrow: "Rendering",
    h1: "Traditional smooth render",
    intro:
      "Hand-applied sand and cement rendering, floated flat for a clean, timeless finish. The right choice for period properties, patch repairs and anywhere the elevation is going to be painted.",
    overview: {
      heading: "What traditional smooth render is",
      paragraphs: [
        "Traditional render is sand, cement and lime mixed on site and applied in coats. A scratch coat goes on first and is keyed to give the next coat something to grip, then a float coat brings the wall flat and true. The final surface is worked with a float and sponge to a smooth, even finish, then decorated with a breathable masonry paint once it has fully dried out.",
        "It is the oldest method we offer and still the most versatile. Because it is mixed on site rather than supplied as a proprietary system, it can be tailored to the wall it is going on — a softer, more lime-rich mix for older solid-wall properties, a stronger mix where the substrate calls for it.",
        "That flexibility is exactly why it remains the sensible option for period and heritage properties, and for repair work where new render has to marry into a large existing elevation without the join announcing itself.",
        "A properly floated flat wall is unforgiving of shortcuts — there is nowhere for a wave or a hollow to hide once the light rakes across it. It is a finish that rewards taking the time to get the float coat right.",
      ],
    },
    benefitsHeading: "Why choose traditional render",
    benefits: [
      {
        title: "Any colour you like",
        body: "Painted rather than pre-coloured, so you're not limited to a manufacturer's range — and you can change the colour later without touching the render.",
      },
      {
        title: "Ideal for period property",
        body: "The mix can be adjusted to suit older, softer solid-wall construction rather than forcing a modern system onto it.",
      },
      {
        title: "Best for repairs and patching",
        body: "New work can be blended into an existing rendered elevation far more convincingly than with a proprietary thin-coat system.",
      },
      {
        title: "Genuinely flat finish",
        body: "Floated and sponged by hand to a true, level surface — the crisp, understated look you can't get from a textured render.",
      },
      {
        title: "Cost effective",
        body: "Usually the most economical of the three systems in material terms, particularly across larger areas.",
      },
      {
        title: "Proven and repairable",
        body: "A well-understood method with a long track record, and straightforward to repair locally in years to come.",
      },
    ],
    suitedToHeading: "Smooth render suits",
    suitedTo: [
      "Period and older solid-wall properties",
      "Patch repairs and making good after structural or damp work",
      "Elevations that are going to be painted a specific colour",
      "Garden and boundary walls being rendered to match a house",
      "Chimney stacks, porches, bay returns and smaller detail areas",
      "Projects where the flattest possible finish matters more than texture",
    ],
    specs: [
      {
        label: "System build-up",
        value: "Scratch coat, float coat and finishing coat, mixed on site and applied by hand.",
      },
      {
        label: "Applied thickness",
        value: "Typically 20–25mm across the coats, depending on how true the substrate is to begin with.",
      },
      {
        label: "Finish",
        value: "Floated and sponged smooth. A light textured finish is available if preferred.",
      },
      {
        label: "Decoration",
        value: "Painted with a breathable masonry paint once the render has fully dried — usually a minimum of 3–4 weeks after application.",
      },
      {
        label: "Suitable substrates",
        value: "Brick, block, stone and existing sound render.",
      },
      {
        label: "Typical duration",
        value: "Around 7–12 working days for a full house, allowing curing time between coats, plus scaffold.",
      },
      {
        label: "Weather requirements",
        value: "Applied above 5°C and protected from frost and from drying out too fast in strong sun or wind.",
      },
      {
        label: "Reinforcement",
        value: "Mesh reinforcement and beading used at changes of substrate and around openings where movement is likely.",
      },
    ],
    process: [
      {
        title: "Survey and quotation",
        body: "We assess the substrate and the condition of any existing render, agree the specification and issue a detailed written quotation.",
      },
      {
        title: "Preparation",
        body: "Scaffold up, loose and blown material hacked off, the wall cleaned down and dampened as needed, then beads set out.",
      },
      {
        title: "Scratch and float coats",
        body: "The scratch coat is applied and keyed, then left to cure before the float coat brings the elevation flat, plumb and true.",
      },
      {
        title: "Finishing and handover",
        body: "The final coat is floated and sponged to a smooth finish, beads cleaned off, and the site left tidy. We'll advise when it's ready to paint.",
      },
    ],
    faqs: [
      {
        q: "How long before smooth render can be painted?",
        a: "Allow a minimum of three to four weeks, and longer in cold or damp weather. The render needs to have dried out and carbonated properly. Painting too early traps moisture behind the paint film and is one of the most common reasons render paint fails early — it's worth the wait.",
      },
      {
        q: "Is smooth render more likely to crack than silicone?",
        a: "Traditional render is less flexible than a mesh-reinforced thin-coat system, so it is more susceptible to fine cracking where a building moves. Correct mix design, proper beading and mesh at vulnerable points make a considerable difference. Where a property is known to move, we'd generally recommend a silicone system instead.",
      },
      {
        q: "Can you repair an existing rendered wall rather than redo it?",
        a: "Often, yes. If the majority of the render is sound and well bonded, hacking off the failed areas and making good is usually the more sensible option. We'll tap the elevation through when we survey and tell you honestly how much of it is holding on — sometimes the answer is that a full re-render is the better value job.",
      },
      {
        q: "What paint should be used on smooth render?",
        a: "A breathable, vapour-permeable masonry paint. Standard non-breathable paints seal the surface and can trap moisture in the wall, which leads to blowing and flaking later. We'll specify a suitable product as part of the quotation.",
      },
      {
        q: "Is sand and cement render cheaper than silicone or monocouche?",
        a: "The materials are usually cheaper, but it is more labour-intensive and takes longer on site because each coat has to cure. Once painting is factored in, the overall figures are often closer than people expect. We'll quote whichever systems you'd like to compare so you can see the difference rather than guess at it.",
      },
      {
        q: "Can you render a garden or boundary wall to match the house?",
        a: "Yes, and it's a common request — particularly where a wall is being rebuilt at the same time as the house is rendered. Since we do the brickwork as well, both parts of that job can be handled by the same team.",
      },
    ],
    card: {
      src: "/images/services/smooth-render-card.jpg",
      alt: "Smooth-rendered bay and porch in off-white, with dark grey window frames and a sandstone path",
    },
    gallery: [
      {
        src: "/images/services/smooth-render-detail.jpg",
        alt: "Gable end in smooth sand and cement render, hand-finished flat around the window reveal",
      },
      {
        src: "/images/services/smooth-render-in-progress.jpg",
        alt: "AJP renderer rubbing up the top coat on a bungalow elevation",
      },
      {
        src: "/images/services/smooth-render-bungalow.jpg",
        alt: "Bungalow side elevation finished in smooth grey sand and cement render, flat and even along its full length",
      },
    ],
    reviewTag: "render",
  },

  {
    slug: "brickwork",
    name: "Brickwork & Garden Walls",
    shortName: "Brickwork",
    metaTitle: "Brickwork, Boundary & Garden Walls Cheshire",
    metaDescription:
      "Bricklayers for boundary walls, garden walls, entrance pillars and extension brick and blockwork across Cheshire, South Manchester, Wirral and Chester. Proper foundations, neat pointing, detailed quotations.",
    keywords: [
      "bricklayer Cheshire",
      "boundary walls",
      "garden walls",
      "brick entrance pillars",
      "extension brickwork",
      "brick and blockwork South Manchester",
    ],
    eyebrow: "Brickwork",
    h1: "Brickwork, walls & pillars",
    intro:
      "Boundary walls, garden and retaining walls, brick entrance pillars and extension brick and blockwork — built on proper foundations and finished with the pointing and detailing that make the difference.",
    overview: {
      heading: "Brickwork done properly",
      paragraphs: [
        "Most of what separates good brickwork from bad is invisible by the time the job is finished. The depth and width of the foundation, whether engineering brick was used below DPC, whether piers were built in at the right centres, whether wall ties and movement joints went where they should — none of it shows in a photograph, and all of it decides whether the wall is still straight and sound in twenty years.",
        "We build to those details as a matter of course and we set them out in the quotation, so you can see exactly what you're paying for and compare it properly against anyone else you're speaking to.",
        "Above ground, it comes down to consistency: even perp joints, a level course line, clean pointing struck the same way throughout, and a coping detail that actually throws water clear of the face of the wall.",
        "We take on brickwork alongside our rendering work, which is useful on projects where a wall is being built and then rendered to match the house — one team, one quotation, and no gap between trades for something to fall through.",
      ],
    },
    benefitsHeading: "What we build",
    benefits: [
      {
        title: "Boundary walls",
        body: "Front and side boundary walls built on concrete foundations, with engineering brick below DPC, piers at the right centres and a coping detail that sheds water clear of the face.",
      },
      {
        title: "Garden walls",
        body: "Feature and retaining garden walls, planters and raised beds. Retaining work gets the drainage and weep holes it needs behind it, not just a wall in front of soil.",
      },
      {
        title: "Brick entrance pillars",
        body: "Gate and driveway pillars built square and plumb, with capping, and ducting run through for gate automation, lighting or an intercom where you want it.",
      },
      {
        title: "Extension brick & blockwork",
        body: "Cavity brick and blockwork for extensions, including insulation, wall ties, cavity trays and lintels, laid to the structural drawings and ready for inspection.",
      },
      {
        title: "Brick matching",
        body: "Sourcing a brick that genuinely matches your existing house, including reclaimed where that's what the job needs. We'll bring samples to hold against the wall.",
      },
      {
        title: "Repairs and rebuilds",
        body: "Rebuilding storm-damaged, leaning or failed walls, cutting out and replacing spalled brickwork, and repointing where the mortar has gone.",
      },
    ],
    suitedToHeading: "Typical brickwork projects",
    suitedTo: [
      "A new front boundary wall with pillars and railings",
      "Rebuilding a leaning or storm-damaged garden wall",
      "Driveway entrance pillars with ducting for gates and lighting",
      "Brick and blockwork shell for a single or two-storey extension",
      "Retaining walls to level a sloping garden",
      "Repointing and replacing spalled or frost-damaged brickwork",
    ],
    specs: [
      {
        label: "Foundations",
        value: "Concrete strip foundations sized to the height of the wall and the ground conditions, dug and poured as part of the works.",
      },
      {
        label: "Below ground",
        value: "Engineering brick below DPC with a damp proof course bedded in at the correct level.",
      },
      {
        label: "Piers and stability",
        value: "Piers built in at appropriate centres for the wall height, with movement joints where the length of the run requires them.",
      },
      {
        label: "Mortar",
        value: "Mix specified to suit the brick and the exposure, coloured to match existing where we're joining onto original work.",
      },
      {
        label: "Pointing",
        value: "Struck consistently throughout — weather struck, bucket handle or flush, agreed with you before we start.",
      },
      {
        label: "Copings and caps",
        value: "Brick-on-edge, cast concrete or natural stone copings and pillar caps, detailed to throw water clear of the wall face.",
      },
      {
        label: "Extension work",
        value: "Cavity construction with insulation, stainless wall ties, cavity trays, weep vents and lintels to the structural drawings.",
      },
      {
        label: "Typical duration",
        value: "A few days for pillars or a short garden wall; two to four weeks for an extension shell, depending on size and access.",
      },
    ],
    process: [
      {
        title: "Site visit and quotation",
        body: "We measure up, check ground conditions and access, talk through bricks and coping options, and issue a detailed written quotation itemising the foundation and the specification.",
      },
      {
        title: "Setting out and foundations",
        body: "Levels and lines set out, foundations dug and poured, and left to cure before anything is built off them.",
      },
      {
        title: "Building the wall",
        body: "Brickwork laid to line and gauge, with piers, ties, DPC and any ducting or drainage built in as the wall goes up.",
      },
      {
        title: "Pointing and completion",
        body: "Copings and caps bedded, joints pointed consistently, brickwork cleaned down, and all spoil and materials cleared from site.",
      },
    ],
    faqs: [
      {
        q: "Do I need planning permission for a boundary wall?",
        a: "In England you generally need permission for a wall over 1 metre high where it fronts a highway, or over 2 metres elsewhere — and rules are tighter for listed buildings and conservation areas. It's your local authority's call, but we'll flag it at survey stage if we think your project is near a threshold rather than let you find out afterwards.",
      },
      {
        q: "Can you match the bricks on my existing house?",
        a: "Usually, yes. Brick matching is part of the job on any extension or repair, and we'll bring samples to hold against the existing wall in daylight before ordering. On older properties reclaimed brick is often the closest match. A brand-new brick next to a hundred years of weathering will never be identical, and we'd rather set that expectation at the start.",
      },
      {
        q: "How deep do the foundations need to be?",
        a: "It depends on the height of the wall and the ground conditions — deeper on clay, deeper again near mature trees. A low garden wall needs far less than a two-metre boundary wall with pillars. We size it at survey and state it in the quotation, because it's the single most common place cheap quotes cut corners.",
      },
      {
        q: "Do you build retaining walls?",
        a: "Yes. Retaining walls need drainage and weep holes behind them and the right thickness for the height of soil they're holding back. Above certain heights they need structural design, and we'll tell you if your project falls into that bracket rather than build something that isn't up to the job.",
      },
      {
        q: "Can you build the wall and then render it?",
        a: "Yes, and it's one of the advantages of us doing both trades. Whether it's a boundary wall being rendered to match a house or an extension being built and then rendered as a single package, it's one team and one quotation.",
      },
      {
        q: "Do you take on extension brickwork for builders and developers?",
        a: "We do — brick and blockwork packages for extensions and small developments are a regular part of our work, and we're used to working to drawings and to a programme alongside other trades.",
      },
    ],
    card: {
      src: "/images/services/brickwork-card.jpg",
      alt: "Newly built red brick boundary wall with a brick-on-edge coping course",
    },
    gallery: [
      {
        src: "/images/services/brickwork-garden-wall.jpg",
        alt: "Newly built red brick garden wall with a brick-on-edge coping and neatly struck joints",
      },
      {
        src: "/images/services/brickwork-boundary-wall.jpg",
        alt: "Rebuilt brick boundary wall running the length of a driveway, with railings and gates at the end",
      },
      {
        src: "/images/services/brickwork-extension.jpg",
        alt: "Extension in brick and blockwork with the roof timbers being set out",
      },
    ],
    reviewTag: "brickwork",
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

/**
 * Up to three genuine reviews to show on a service page.
 *
 * The three render pages share one tag, so a plain "newest three" would put the
 * same block on all of them — duplicated content across pages that are supposed
 * to rank separately. Instead each page takes a different window of the tagged
 * reviews, offset by its position among the pages sharing that tag, wrapping
 * round if the pool is short. Deterministic, so the build stays static.
 */
export function reviewsForService(slug: string, count = 3) {
  const service = getServicePage(slug);
  if (!service) return [];

  const pool = reviewsByTag(service.reviewTag);
  if (pool.length === 0) return [];

  const offset =
    servicePages
      .filter((page) => page.reviewTag === service.reviewTag)
      .findIndex((page) => page.slug === slug) * count;

  return Array.from({ length: Math.min(count, pool.length) }, (_, i) => {
    return pool[(offset + i) % pool.length];
  });
}

/** The other services, for the cross-link block at the foot of each page. */
export function relatedServices(currentSlug: string) {
  return servicePages
    .filter((page) => page.slug !== currentSlug)
    .map((page) => ({
      title: page.shortName,
      body: page.intro,
      href: `/services/${page.slug}`,
      image: page.card,
    }));
}
