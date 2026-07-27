import Link from "next/link";
import Image from "next/image";
import { towns } from "@/lib/site";
import { Eyebrow } from "@/components/site/primitives";

export function Areas() {
  return (
    <section id="areas" className="container-1200 py-14 nav:py-[90px]">
      <div className="grid grid-cols-1 items-center gap-14 nav:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow className="mb-4">Where we work</Eyebrow>
          <h2 className="mb-4 text-[30px] font-medium leading-[1.12] tracking-[-0.01em] text-ink nav:text-[38px]">
            Serving Cheshire, South Manchester &amp; the North West
          </h2>
          <p className="mb-[26px] text-[16.5px] text-body-2">
            Covering Cheshire, South Manchester, Wirral, Liverpool, Wigan,
            Chester and North Wales — including:
          </p>
          <div className="mb-[26px] flex flex-wrap gap-[9px]">
            {towns.map((town) => (
              <span
                key={town}
                className="border border-line-5 bg-chip px-[14px] py-[7px] text-[13.5px] text-slate-ui"
              >
                {town}
              </span>
            ))}
          </div>
          <Link
            href="/areas-we-cover"
            className="text-[15px] font-semibold text-link hover:underline"
          >
            See all the areas we cover →
          </Link>
        </div>
        {/* Rendered at its natural 11:9 ratio — it's a designed graphic with
            text baked in, so cropping it to a fixed ratio would clip the
            title and the legend. */}
        <Image
          src="/images/coverage-map.png"
          alt="Map of the areas AJP Contractor cover, showing Manchester and Liverpool as main hubs alongside Formby, Wigan, Warrington, Altrincham, Wilmslow, Knutsford, the Wirral, Chester, Wrexham and Llandudno"
          width={2200}
          height={1800}
          // Fine text and hairline coastlines: WebP at the default 75 turns the
          // small town labels to mush. 90 costs a few KB and keeps them legible.
          quality={90}
          // Deliberately overstated — the slot is ~590px, but this graphic is
          // drawn at 2200px with 4px-tall sub-labels, so at 1:1 it reads soft on
          // a non-retina screen. Asking for ~900px makes the browser fetch a
          // supersampled variant at every DPR. Costs ~20KB, and it's the only
          // thing that actually fixes the softness at this display size.
          sizes="(min-width: 1224px) 900px, (min-width: 760px) 75vw, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
