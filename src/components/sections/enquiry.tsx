import { MessageCircle, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/site/primitives";
import { EnquiryForm } from "@/components/sections/enquiry-form";

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex items-center gap-[14px] text-white"
    >
      <span className="flex size-[42px] shrink-0 items-center justify-center border border-white/25">
        {icon}
      </span>
      <span>
        <span className="block text-[12.5px] uppercase tracking-[0.08em] text-steel-light">
          {label}
        </span>
        <span className="text-[17px] font-semibold">{value}</span>
      </span>
    </a>
  );
}

/** Primary conversion section: navy gradient, contact details + enquiry form. */
export function Enquiry() {
  return (
    <section id="enquiry" className="bg-navy-gradient text-white">
      <div className="container-1200 grid grid-cols-1 items-start gap-14 py-14 nav:grid-cols-[0.9fr_1.1fr] nav:py-[88px]">
        <div>
          <Eyebrow tone="light" className="mb-4">
            Get in touch
          </Eyebrow>
          <h2 className="mb-[18px] text-[30px] font-medium leading-[1.12] tracking-[-0.01em] text-white nav:text-[38px]">
            Let&rsquo;s discuss your project
          </h2>
          <p className="mb-[34px] max-w-[420px] text-[16.5px] text-on-navy">
            Tell us about your plans and upload any photos you have. A member of
            our team will be in touch with clear, honest advice and a detailed
            quotation.
          </p>
          {/* The form beside this is the route we want. These two are the
              fallbacks for someone who won't fill one in — the phone row that
              used to head this list has been withdrawn. */}
          <div className="flex flex-col gap-[18px]">
            <ContactRow
              icon={<MessageCircle className="size-[18px]" strokeWidth={1.75} />}
              label="WhatsApp"
              value="Message us"
              href={site.whatsappHref}
              external
            />
            <ContactRow
              icon={<Mail className="size-[18px]" strokeWidth={1.75} />}
              label="Email"
              value={site.email}
              href={site.emailHref}
            />
          </div>
        </div>

        <EnquiryForm location="homepage" />
      </div>
    </section>
  );
}
