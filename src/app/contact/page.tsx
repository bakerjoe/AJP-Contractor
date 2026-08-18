import { ClipboardList, Mail, MessageCircle, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { Faqs, Section, SectionHeading } from "@/components/page/sections";
import { Eyebrow } from "@/components/site/primitives";
import { EnquiryForm } from "@/components/sections/enquiry-form";

export const metadata = pageMetadata({
  title: "Contact & Free Quotation",
  description:
    "Request a detailed written quotation for rendering or brickwork across Cheshire, South Manchester, the Wirral, Liverpool, Wigan and Chester. Send the enquiry form, WhatsApp us or drop us an email.",
  path: "/contact",
  keywords: [
    "rendering quote Cheshire",
    "render quotation South Manchester",
    "bricklayer quote Wirral",
  ],
});

const faqs = [
  {
    q: "How quickly will you get back to me?",
    a: "Usually the same working day, and always within one. The enquiry form is the quickest route to a useful reply — it reaches us whether or not we are up on scaffold, and it lets you attach photos so our first answer can be a real one rather than a request for more information.",
  },
  {
    q: "Is a quotation free?",
    a: "Yes. The site visit and the written quotation are both free and come with no obligation.",
  },
  {
    q: "What should I send with my enquiry?",
    a: "Photos are the single most useful thing — a couple of each elevation, plus close-ups of anything that concerns you such as cracking or blown render. Your postcode and a rough idea of timing help us plan the visit.",
  },
  {
    q: "Do you charge for the site visit?",
    a: "No. We'd rather come and look than quote blind, so the visit is on us whether or not you go ahead.",
  },
];

/**
 * Ordered by how much we want them used. The enquiry form leads because it is
 * the only route that arrives with photos, a postcode and a timescale already
 * attached, which is what lets the first reply be a useful one.
 */
const contactMethods = [
  {
    icon: ClipboardList,
    label: "Enquiry form",
    value: "Send your details",
    href: "#enquiry-form",
    note: "Fastest route to a quotation",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message us",
    href: site.whatsappHref,
    note: "Send photos directly",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: site.emailHref,
    note: "We reply within one working day",
  },
];

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <JsonLd data={faqSchema(faqs)} />

      <PageHero
        eyebrow="Get in touch"
        title="Request a quotation"
        intro="Tell us about your project and upload any photos you have. We'll come back to you with honest advice and a detailed written quotation — no obligation, no pressure."
        crumbs={[{ name: "Contact", path: "/contact" }]}
        primaryHref="#enquiry-form"
        primaryLabel="Jump to the form"
      />

      {/* Contact methods */}
      <Section className="!pb-0">
        <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-3">
          {contactMethods.map((method) => (
            <a
              key={method.label}
              href={method.href}
              {...(method.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex items-start gap-4 border border-line bg-white p-7 transition-shadow hover:border-line-3 hover:shadow-[0_18px_40px_-24px_rgba(20,39,63,0.4)]"
            >
              <span className="flex size-[44px] shrink-0 items-center justify-center border border-line-4 text-navy">
                <method.icon className="size-[19px]" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-[12.5px] font-semibold uppercase tracking-[0.08em] text-steel">
                  {method.label}
                </span>
                <span className="block text-[18px] font-semibold text-navy">
                  {method.value}
                </span>
                <span className="block text-[13.5px] text-muted-ink">
                  {method.note}
                </span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      {/* The full enquiry form from the brief. Navy band, matching the
          homepage treatment — the form itself renders as a white card. */}
      <section id="enquiry-form" className="bg-navy-gradient text-white">
        <div className="container-1200 grid grid-cols-1 items-start gap-12 py-14 nav:grid-cols-[0.85fr_1.15fr] nav:py-[80px]">
          <div>
            <Eyebrow tone="light" className="mb-4">
              Enquiry form
            </Eyebrow>
            <h2 className="mb-4 text-[28px] font-medium leading-[1.12] tracking-[-0.01em] text-white nav:text-[36px]">
              Tell us about the project
            </h2>
            <p className="mb-8 max-w-[420px] text-[16.5px] leading-[1.6] text-on-navy">
              The more you can tell us, the more useful our first reply will be.
              Photos of the property are especially helpful.
            </p>
            <div className="border-l-2 border-steel pl-6 text-[15px] leading-[1.7] text-on-navy-2">
              <p className="mb-3">
                <strong className="text-white">Service area:</strong>{" "}
                {site.serviceArea.join(", ")}.
              </p>
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-[4px] size-[16px] shrink-0 text-steel-light"
                  strokeWidth={2}
                  aria-hidden
                />
                Slightly outside that? Ask anyway — it depends on the size of the
                project.
              </p>
            </div>
          </div>

          <EnquiryForm location="contact-page" />
        </div>
      </section>

      <Section tone="surface">
        <SectionHeading eyebrow="Before you write" title="Common questions" />
        <Faqs faqs={faqs} />
      </Section>
    </main>
  );
}
