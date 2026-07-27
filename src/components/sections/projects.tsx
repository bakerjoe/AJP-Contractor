import Link from "next/link";
import Image from "next/image";
import { beforeAfter, layoutFlags, projects } from "@/lib/site";
import { Eyebrow } from "@/components/site/primitives";

function BeforeAfterTag({
  label,
  tone,
}: {
  label: string;
  tone: "before" | "after";
}) {
  return (
    <span
      className={`absolute left-[14px] top-[14px] px-3 py-[6px] font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white ${
        tone === "before" ? "bg-navy" : "bg-[#2f5488]"
      }`}
    >
      {label}
    </span>
  );
}

export function Projects() {
  return (
    <section id="projects" className="container-1200 py-14 nav:py-[90px]">
      <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[600px]">
          <Eyebrow className="mb-4">Recent work</Eyebrow>
          <h2 className="mb-[14px] text-[30px] font-medium leading-[1.1] tracking-[-0.01em] text-ink nav:text-[40px]">
            Real projects, real results
          </h2>
          <p className="text-[17px] text-body-2">
            A selection of completed rendering and brickwork projects. Every job
            photographed on completion — no stock imagery.
          </p>
        </div>
        <Link
          href="/gallery"
          className="border-b-2 border-navy pb-[3px] text-[15px] font-semibold text-navy"
        >
          View full gallery
        </Link>
      </div>

      {layoutFlags.showBeforeAfter && (
        <div className="mb-5 grid grid-cols-1 gap-5 nav:grid-cols-2">
          {(
            [
              ["Before", "before", beforeAfter.before],
              ["After", "after", beforeAfter.after],
            ] as const
          ).map(([label, tone, image]) => (
            <div
              key={tone}
              className="relative overflow-hidden"
              style={{ aspectRatio: "16 / 10" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1224px) 566px, (min-width: 760px) 47vw, 100vw"
                className="object-cover"
              />
              <BeforeAfterTag label={label} tone={tone} />
            </div>
          ))}
        </div>
      )}

      {/* Three further projects, each shown as a stacked before/after so the
          comparison stays legible at a third of the container width. */}
      <div className="grid grid-cols-1 gap-x-5 gap-y-10 nav:grid-cols-3">
        {projects.map((project) => (
          <figure key={project.title}>
            <div className="flex flex-col gap-[6px]">
              {(
                [
                  ["Before", "before", project.before],
                  ["After", "after", project.after],
                ] as const
              ).map(([label, tone, image]) => (
                <div
                  key={tone}
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "16 / 10" }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1224px) 371px, (min-width: 760px) 31vw, 100vw"
                    className="object-cover"
                  />
                  <BeforeAfterTag label={label} tone={tone} />
                </div>
              ))}
            </div>
            <figcaption className="px-[2px] py-[15px]">
              <div className="text-[15.5px] font-semibold text-navy">
                {project.title}
              </div>
              <div className="text-[13.5px] text-muted-ink">{project.meta}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
