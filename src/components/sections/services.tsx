import Link from "next/link";
import Image from "next/image";
import {
  brickworkServices,
  renderingServices,
  type Service,
} from "@/lib/site";
import { Eyebrow } from "@/components/site/primitives";
import { Placeholder } from "@/components/site/placeholder";

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-[22px] border-b border-line pb-[14px] font-sans text-[14px] font-bold uppercase tracking-[0.14em] text-muted-ink">
      {children}
    </h3>
  );
}

function ServiceCard({
  service,
  ratio,
  sizes,
  titleClass,
  bodyClass,
  bodyPad,
}: {
  service: Service;
  ratio: string;
  /** Rendered width of the card, so the browser fetches the right variant. */
  sizes: string;
  titleClass: string;
  bodyClass: string;
  bodyPad: string;
}) {
  return (
    <Link
      href={service.href}
      className="group block border border-line bg-white transition-shadow hover:border-line-3 hover:shadow-[0_18px_40px_-24px_rgba(20,39,63,0.4)]"
    >
      {service.image ? (
        <div className="relative overflow-hidden" style={{ aspectRatio: ratio }}>
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <Placeholder label={service.placeholder} ratio={ratio} />
      )}
      <div className={bodyPad}>
        <h4 className={titleClass}>{service.title}</h4>
        <p className={bodyClass}>{service.body}</p>
      </div>
    </Link>
  );
}

export function Services() {
  return (
    <section id="services" className="container-1200 py-14 nav:py-[90px]">
      <div className="mb-[52px] max-w-[640px]">
        <Eyebrow className="mb-4">What we do</Eyebrow>
        <h2 className="mb-4 text-[30px] font-medium leading-[1.1] tracking-[-0.01em] text-ink nav:text-[40px]">
          Specialist rendering &amp; brickwork
        </h2>
        <p className="text-[17px] text-body-2">
          We focus on what we do best — high-quality render systems and selected
          brickwork for homes and developments across the North West.
        </p>
      </div>

      {/* Rendering */}
      <GroupLabel>Rendering</GroupLabel>
      <div className="mb-16 grid grid-cols-1 gap-[26px] nav:grid-cols-3">
        {renderingServices.map((service) => (
          <ServiceCard
            key={service.title}
            service={service}
            ratio="16 / 11"
            sizes="(min-width: 1224px) 366px, (min-width: 760px) 31vw, 100vw"
            titleClass="mb-[9px] font-serif text-[23px] font-semibold text-navy"
            bodyClass="text-[14.5px] leading-[1.55] text-card-body"
            bodyPad="px-6 pt-6 pb-[26px]"
          />
        ))}
      </div>

      {/* Brickwork */}
      <GroupLabel>Brickwork</GroupLabel>
      <div className="grid grid-cols-1 gap-[22px] nav:grid-cols-3">
        {brickworkServices.map((service) => (
          <ServiceCard
            key={service.title}
            service={service}
            ratio="5 / 4"
            sizes="(min-width: 1224px) 369px, (min-width: 760px) 31vw, 100vw"
            titleClass="mb-[7px] font-serif text-[20px] font-semibold text-navy"
            bodyClass="text-[13.5px] leading-[1.5] text-card-body"
            bodyPad="px-5 pt-5 pb-[22px]"
          />
        ))}
      </div>

      <p className="mt-[34px] text-[14.5px] text-muted-ink">
        We also carry out internal plastering on request.{" "}
        <Link href="/services" className="text-link hover:underline">
          See all services
        </Link>
        .
      </p>
    </section>
  );
}
