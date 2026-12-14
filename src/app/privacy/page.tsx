import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/page/page-hero";
import { Section } from "@/components/page/sections";
import { legalEntity, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy & Cookie Policy",
  description:
    "How AJP Contractor Ltd collects, uses and protects the personal information you give us through this website, the cookies we use, and your rights under UK data protection law.",
  path: "/privacy",
});

/**
 * Privacy & cookie policy.
 *
 * Written against what the site *actually* does rather than from a template:
 * the field list matches `lib/enquiry.ts`, the cookie table matches what
 * `components/site/analytics.tsx` allows before and after consent, and the
 * processor list is the three services the code really talks to. If any of
 * those change, this page is part of the change.
 *
 * The content is data below rather than JSX so the structure stays obvious and
 * every section gets an `id` to link to — `/privacy#cookies` in particular is
 * linked from the cookie banner.
 */

type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] };

type PolicySection = { id: string; heading: string; blocks: Block[] };

const sections: PolicySection[] = [
  {
    id: "who-we-are",
    heading: "1. Who we are",
    blocks: [
      {
        kind: "p",
        text: `AJP Contractor Ltd (“we”, “us”, “our”) is a rendering and brickwork contractor working across Cheshire, South Manchester, the Wirral, Liverpool, Wigan, Chester and North Wales. We are the “data controller” for the personal information described in this policy, which means we decide what is collected and why.`,
      },
      {
        kind: "table",
        head: ["", ""],
        rows: [
          ["Company name", site.name],
          ["Registered company number", legalEntity.companyNumber],
          ["Registered office", legalEntity.registeredOffice],
          ["ICO registration number", legalEntity.icoRegistration],
          ["Email", site.email],
          ["Phone", "07412 831146"],
        ],
      },
    ],
  },
  {
    id: "scope",
    heading: "2. What this policy covers",
    blocks: [
      {
        kind: "p",
        text: `This policy explains what personal information we collect through ${site.url}, why we collect it, who we share it with, how long we keep it and what rights you have over it. It also covers the cookies this website uses.`,
      },
      {
        kind: "p",
        text: "It does not cover other websites we link to, such as our Checkatrade or Google profiles. Those are run by other organisations under their own privacy policies.",
      },
    ],
  },
  {
    id: "information-we-collect",
    heading: "3. The information we collect",
    blocks: [
      {
        kind: "p",
        text: "When you complete the enquiry form on this website, we ask for:",
      },
      {
        kind: "list",
        items: [
          "Your name.",
          "Your phone number, your email address, or both — we need at least one in order to reply.",
          "The postcode of the property the work relates to.",
          "The service you are interested in, and, if you choose to give them, your rough timeline and budget range.",
          "A description of the work you would like us to quote for.",
          "Up to six photographs of the property, if you choose to attach them.",
        ],
      },
      {
        kind: "p",
        text: "Photographs are usually resized and re-encoded by your own browser before they are sent, which removes most embedded metadata such as GPS coordinates. That is a side effect of shrinking them rather than a guarantee — with some file types and browsers the original file is sent unchanged — so please only attach photographs you are happy for us to hold.",
      },
      {
        kind: "p",
        text: "If you contact us by email or WhatsApp instead, we hold whatever you choose to tell us in that conversation.",
      },
      {
        kind: "p",
        text: "The website also records your IP address briefly when an enquiry is submitted. It is held in memory only, for up to ten minutes, purely to stop the same connection submitting the form repeatedly. It is not written to disk, not included in the enquiry we receive, and not used to identify you.",
      },
      {
        kind: "p",
        text: "If — and only if — you accept cookies, we also collect information about how the site is used and whether you arrived from one of our ads. See section 5.",
      },
    ],
  },
  {
    id: "how-we-use-it",
    heading: "4. How we use it, and our lawful basis",
    blocks: [
      {
        kind: "p",
        text: "UK data protection law requires us to have a “lawful basis” for using your information. Ours are set out below.",
      },
      {
        kind: "table",
        head: ["What we use it for", "Information used", "Lawful basis"],
        rows: [
          [
            "Replying to your enquiry, arranging a site visit and preparing a quotation",
            "Name, contact details, postcode, project description, photographs",
            "Taking steps at your request before entering into a contract",
          ],
          [
            "Carrying out and managing work you engage us for",
            "Name, contact details, address, job records",
            "Performance of our contract with you",
          ],
          [
            "Keeping accounting, tax and insurance records",
            "Name, address, job and payment records",
            "Legal obligation, and our legitimate interest in being able to defend a claim",
          ],
          [
            "Protecting the enquiry form from automated spam",
            "IP address, held for up to ten minutes",
            "Our legitimate interest in keeping the form usable",
          ],
          [
            "Understanding how visitors find and use the website",
            "Analytics information (see section 5)",
            "Your consent, which you can withdraw at any time",
          ],
        ],
      },
      {
        kind: "p",
        text: "We do not use your information to make automated decisions about you, and we do not profile you.",
      },
    ],
  },
  {
    id: "cookies",
    heading: "5. Cookies, analytics and ad measurement",
    blocks: [
      {
        kind: "p",
        text: "No cookies are set when you first arrive on this website. We use Google Analytics to understand how people find and use the site, and Google Ads to advertise it. Until you choose “Accept” on the cookie banner, Google’s tag runs in a restricted mode that sets no cookies and stores nothing on your device.",
      },
      {
        kind: "p",
        text: "If you accept, Google may set the following cookies. The analytics cookies count visits; the Google Ads cookies record whether you arrived from one of our ads, so we can tell which ads lead to enquiries:",
      },
      {
        kind: "table",
        head: ["Cookie", "Purpose", "Expires after"],
        rows: [
          [
            "_ga",
            "Tells one returning visitor apart from another, so a repeat visit is not counted as a new person",
            "2 years",
          ],
          [
            `_ga_${site.gaMeasurementId.replace(/^G-/, "")}`,
            "Keeps track of the current visit",
            "2 years",
          ],
          [
            "_gcl_au",
            "Google Ads: links a visit to the ad click that started it, so an enquiry can be credited to that ad",
            "3 months",
          ],
          [
            "_gcl_aw",
            "Google Ads: stores the ad click ID when you arrive from one of our ads",
            "3 months",
          ],
        ],
      },
      {
        kind: "p",
        text: "Whichever you choose, we keep a record of that choice in your browser’s local storage under the name “ajp-cookie-consent-v2”. It is not a cookie, it is never sent to our server, and it exists only so that we do not ask you again on every page.",
      },
      {
        kind: "p",
        text: "You can change your mind whenever you like using the “Cookie preferences” link at the bottom of any page, or by clearing the site’s data in your browser settings. Declining does not affect any part of the website.",
      },
      {
        kind: "p",
        text: "We use the Google Ads cookies only to measure our own ads. We do not use them, or our analytics data, for remarketing or personalised advertising, and we do not track you across other websites.",
      },
      {
        kind: "p",
        text: "If you arrive from one of our Google ads, the web address includes a click reference from Google. If you then send an enquiry, we keep that reference with it so we can later tell Google which ads led to work. This happens whether or not you accept cookies, because it is part of the enquiry you choose to send.",
      },
    ],
  },
  {
    id: "sharing",
    heading: "6. Who we share it with",
    blocks: [
      {
        kind: "p",
        text: "We do not sell your personal information, and we do not share it with anyone for their own marketing. We do use a small number of service providers who process information on our behalf, under contract and on our instructions only:",
      },
      {
        kind: "list",
        items: [
          `Website hosting — ${legalEntity.hostingProvider}, who host this website and keep short-lived server logs.`,
          "Email delivery — Resend, who deliver enquiry form submissions to our inbox. The contents of your enquiry, including any photographs, pass through their service.",
          "Website analytics and ad measurement — Google Ireland Limited, who provide Google Analytics and Google Ads, and only where you have accepted cookies.",
        ],
      },
      {
        kind: "p",
        text: "Beyond those providers, we may share your information with suppliers or subcontractors where that is necessary to quote for or carry out your work, with our accountant, insurers and professional advisers, and with anyone we are required to share it with by law.",
      },
    ],
  },
  {
    id: "transfers",
    heading: "7. Storing information outside the UK",
    blocks: [
      {
        kind: "p",
        text: "Some of the providers listed above are based outside the UK, or use infrastructure outside it. Where your information is transferred out of the UK, we rely on the safeguards UK law provides for this — either the country having been formally recognised as offering adequate protection, or contractual terms approved for that purpose, such as the UK International Data Transfer Addendum.",
      },
    ],
  },
  {
    id: "retention",
    heading: "8. How long we keep it",
    blocks: [
      {
        kind: "table",
        head: ["Information", "How long we keep it"],
        rows: [
          [
            "Enquiries that do not lead to work",
            `${legalEntity.retention.unsuccessfulEnquiries} from your last contact with us, then deleted`,
          ],
          [
            "Customer and job records where we carried out work",
            `${legalEntity.retention.customerRecords} after the work is completed, so we can meet tax and accounting requirements and deal with any claim or guarantee question`,
          ],
          [
            "Website analytics information",
            `${legalEntity.retention.analytics}, after which Google deletes it automatically`,
          ],
        ],
      },
      {
        kind: "p",
        text: "If you would like us to delete your enquiry sooner than that, just ask — see section 9.",
      },
    ],
  },
  {
    id: "your-rights",
    heading: "9. Your rights",
    blocks: [
      {
        kind: "p",
        text: "Under UK data protection law you have the right to:",
      },
      {
        kind: "list",
        items: [
          "Ask for a copy of the personal information we hold about you.",
          "Ask us to correct anything that is wrong or incomplete.",
          "Ask us to delete your information, where there is no good reason for us to keep it.",
          "Ask us to restrict how we use it while a concern is looked into.",
          "Object to us using your information where we rely on legitimate interests.",
          "Ask us to transfer your information to you or another provider in a portable format.",
          "Withdraw your consent to cookies at any time, using the “Cookie preferences” link at the bottom of any page.",
        ],
      },
      {
        kind: "p",
        text: `To exercise any of these, email ${site.email} or call us. We will respond within one month, and it is free of charge.`,
      },
      {
        kind: "p",
        text: "If you are unhappy with how we have handled your information, please tell us first so we can put it right. You also have the right to complain to the Information Commissioner’s Office (ICO) at ico.org.uk, by calling 0303 123 1113, or by writing to Information Commissioner’s Office, Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF.",
      },
    ],
  },
  {
    id: "security",
    heading: "10. Keeping your information secure",
    blocks: [
      {
        kind: "p",
        text: "Everything you send through this website travels over an encrypted (HTTPS) connection. Enquiries are delivered straight to our email inbox — this website holds no customer database, so there is no store of past enquiries sitting on it to be broken into. Access to our email and job records is limited to the people at AJP who need it.",
      },
    ],
  },
  {
    id: "children",
    heading: "11. Children",
    blocks: [
      {
        kind: "p",
        text: "Our services are aimed at property owners and are not directed at children. We do not knowingly collect information about anyone under 18. If you believe a child has sent us their details, please contact us and we will delete them.",
      },
    ],
  },
  {
    id: "changes",
    heading: "12. Changes to this policy",
    blocks: [
      {
        kind: "p",
        text: `We may update this policy from time to time — for example if we start using a new service provider. The current version was last updated on ${legalEntity.policyUpdated}. If we make a significant change, we will make that clear on this page.`,
      },
    ],
  },
];

function LegalTable({ head, rows }: { head: string[]; rows: string[][] }) {
  const hasHeadings = head.some((cell) => cell !== "");

  return (
    /* Long cells make this wider than a phone on the widest tables, so the
       table scrolls inside its own box rather than the page scrolling. */
    <div className="overflow-x-auto border border-line">
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-[1.6]">
        {hasHeadings && (
          <thead>
            <tr className="bg-surface">
              {head.map((cell) => (
                <th
                  key={cell}
                  scope="col"
                  className="border-b border-line px-4 py-3 font-semibold text-ink"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-line last:border-b-0">
              {row.map((cell, i) => (
                <td
                  key={cell}
                  className={
                    i === 0
                      ? "px-4 py-3 align-top font-semibold text-ink"
                      : "px-4 py-3 align-top text-body"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-[18px]">
      {blocks.map((block, i) => {
        if (block.kind === "p") {
          return (
            <p key={i} className="max-w-[760px] text-[16.5px] leading-[1.7] text-body">
              {block.text}
            </p>
          );
        }
        if (block.kind === "list") {
          return (
            <ul
              key={i}
              className="flex max-w-[760px] list-disc flex-col gap-[10px] pl-5 text-[16.5px] leading-[1.7] text-body marker:text-steel"
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return <LegalTable key={i} head={block.head} rows={block.rows} />;
      })}
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy & Cookie Policy", path: "/privacy" },
        ])}
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy & Cookie Policy"
        intro="What we collect when you enquire, what we do with it, and how to tell us to stop."
        crumbs={[{ name: "Privacy & Cookie Policy", path: "/privacy" }]}
      />

      <Section>
        <p className="mb-10 text-[15px] text-muted-ink">
          Last updated {legalEntity.policyUpdated}
        </p>

        <div className="flex flex-col gap-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="mb-5 text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-ink nav:text-[26px]">
                {section.heading}
              </h2>
              <Blocks blocks={section.blocks} />
            </section>
          ))}

          <section id="contact-us" className="scroll-mt-24">
            <h2 className="mb-5 text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-ink nav:text-[26px]">
              13. How to contact us
            </h2>
            <p className="max-w-[760px] text-[16.5px] leading-[1.7] text-body">
              For anything to do with this policy or your information, email{" "}
              <a href={site.emailHref} className="text-link underline underline-offset-2">
                {site.email}
              </a>{" "}
              or call{" "}
              <a href={site.phoneHref} className="text-link underline underline-offset-2">
                07412 831146
              </a>
              .
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
