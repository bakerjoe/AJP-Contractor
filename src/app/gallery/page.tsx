import Link from "next/link";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { Section, SectionHeading } from "@/components/page/sections";
import { Photo } from "@/components/site/photo";
import { servicePages } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Project Gallery — Rendering & Brickwork",
  description:
    "Completed rendering and brickwork projects across Cheshire, South Manchester, the Wirral and Chester. Silicone render, monocouche, smooth render, garden walls and extension brickwork — all our own photography.",
  path: "/gallery",
  keywords: [
    "rendering before and after",
    "render gallery Cheshire",
    "brickwork projects North West",
  ],
});

/**
 * Gallery — the client's own photography throughout.
 *
 * Captions name the work and the system rather than a town: the placeholder
 * copy invented locations (Wilmslow, Hale, Knutsford) that we can't stand
 * behind, and the same decision was already taken for the homepage projects in
 * `lib/site.ts`. Real locations can go back in once they're confirmed.
 */
type Photograph = { src: string; alt: string };

type GalleryItem = {
  caption: string;
  service: string;
  image: Photograph;
};

const beforeAfter: {
  before: Photograph;
  after: Photograph;
  caption: string;
}[] = [
  {
    before: {
      src: "/images/gallery/pebbledash-before.jpg",
      alt: "Rear of a semi-detached house in tired red-painted pebbledash, scaffold in place",
    },
    after: {
      src: "/images/gallery/pebbledash-after.jpg",
      alt: "The same elevation re-rendered in cream silicone render",
    },
    caption: "Pebbledash stripped back and re-rendered in silicone",
  },
  {
    before: {
      src: "/images/gallery/smooth-render-before.jpg",
      alt: "Upper storey of a semi-detached house in bare brickwork before rendering",
    },
    after: {
      src: "/images/gallery/smooth-render-after.jpg",
      alt: "The same upper storey finished in smooth render, ready for painting",
    },
    caption: "Smooth sand and cement render to an upper storey",
  },
];

const projects: GalleryItem[] = [
  {
    caption: "Full house silicone re-render",
    service: "Silicone render",
    image: {
      src: "/images/gallery/silicone-full-house.jpg",
      alt: "Bungalow and rear extension finished in off-white silicone render",
    },
  },
  {
    caption: "Contemporary home, monocouche render",
    service: "Monocouche render",
    image: {
      src: "/images/gallery/monocouche-contemporary-home.jpg",
      alt: "Contemporary house finished in cream monocouche render with dark grey cladding panels",
    },
  },
  {
    caption: "Extension brick and blockwork",
    service: "Brickwork",
    image: {
      src: "/images/gallery/extension-brickwork.jpg",
      alt: "Extension shell in brick and blockwork with the roof timbers set out above",
    },
  },
  {
    caption: "Boundary wall rebuilt with railings",
    service: "Brickwork",
    image: {
      src: "/images/gallery/boundary-wall-railings.jpg",
      alt: "Rebuilt brick boundary wall running the length of a shared driveway",
    },
  },
  {
    caption: "Rendered garden wall and patio",
    service: "Smooth render",
    image: {
      src: "/images/gallery/rendered-garden-wall.jpg",
      alt: "Garden wall finished in smooth render, returning into a stone-clad pier beside a sandstone patio",
    },
  },
  {
    caption: "Retaining and garden walls",
    service: "Brickwork",
    image: {
      src: "/images/gallery/retaining-walls.jpg",
      alt: "Blockwork retaining walls built out to enclose a new garden, mixer on site",
    },
  },
  {
    caption: "Silicone render, rear elevation",
    service: "Silicone render",
    image: {
      src: "/images/gallery/silicone-rear-elevation.jpg",
      alt: "Rear elevation and garage of a bungalow finished in pale silicone render",
    },
  },
  {
    caption: "New front boundary wall",
    service: "Brickwork",
    image: {
      src: "/images/gallery/front-boundary-wall.jpg",
      alt: "New red brick front boundary wall built along a terraced street",
    },
  },
  {
    caption: "Rendered boundary walls, new build",
    service: "Monocouche render",
    image: {
      src: "/images/gallery/rendered-boundary-walls.jpg",
      alt: "Stone-faced new build with monocouche-rendered boundary walls and stone copings",
    },
  },
];

export default function GalleryPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />

      <PageHero
        eyebrow="Our work"
        title="Project gallery"
        intro="Completed rendering and brickwork projects across Cheshire, South Manchester, the Wirral and Chester. Every photograph is our own work on our own jobs — no stock imagery."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />

      <Section>
        <SectionHeading
          eyebrow="Before & after"
          title="The difference a re-render makes"
          intro="The clearest way to judge rendering work is to see what the wall looked like before it."
        />
        <div className="flex flex-col gap-12">
          {beforeAfter.map((pair) => (
            <figure key={pair.caption}>
              <div className="grid grid-cols-1 gap-5 nav:grid-cols-2">
                <div className="relative">
                  <Photo
                    src={pair.before.src}
                    alt={pair.before.alt}
                    ratio="16 / 10"
                    sizes="(min-width: 1224px) 566px, (min-width: 760px) 47vw, 100vw"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-navy">
                    Before
                  </span>
                </div>
                <div className="relative">
                  <Photo
                    src={pair.after.src}
                    alt={pair.after.alt}
                    ratio="16 / 10"
                    sizes="(min-width: 1224px) 566px, (min-width: 760px) 47vw, 100vw"
                  />
                  <span className="absolute top-4 left-4 bg-navy px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-white">
                    After
                  </span>
                </div>
              </div>
              <figcaption className="mt-4 text-[15px] text-body-2">
                {pair.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow="Recent projects"
          title="Rendering & brickwork across the North West"
          intro="A selection of completed work. If you'd like to see more of a particular finish or system, ask and we'll send photographs of similar jobs."
        />
        <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-2 wide:grid-cols-3">
          {projects.map((project) => (
            <figure key={project.caption} className="border border-line bg-white">
              <Photo
                src={project.image.src}
                alt={project.image.alt}
                ratio="4 / 3"
                sizes="(min-width: 1224px) 366px, (min-width: 920px) 31vw, (min-width: 760px) 47vw, 100vw"
              />
              <figcaption className="px-6 pt-5 pb-6">
                <span className="mb-[6px] block text-[12px] font-semibold uppercase tracking-[0.1em] text-steel">
                  {project.service}
                </span>
                <span className="block font-serif text-[19px] font-semibold text-navy">
                  {project.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="By service"
          title="Looking for a particular finish?"
          intro="Each service page covers what the system is, what it suits and how we install it."
        />
        <div className="flex flex-wrap gap-3">
          {servicePages.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="border border-line-4 px-[22px] py-[11px] text-[15px] font-semibold text-navy transition-colors hover:bg-surface"
            >
              {service.shortName}
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Like what you see?"
        body="Send us a few photos of your property and we'll tell you honestly what we'd recommend, followed by a detailed written quotation."
      />
    </main>
  );
}
