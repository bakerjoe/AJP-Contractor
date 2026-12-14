import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, MessageCircle, X } from "lucide-react";
import { reviewStats, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import {
  getLandingPage,
  landingPages,
  landingReviews,
  landingTowns,
} from "@/lib/landing";
import { Faqs, ProcessSteps, Section, SectionHeading } from "@/components/page/sections";
import { Photo } from "@/components/site/photo";
import { Logo } from "@/components/site/logo";
import { Stars } from "@/components/site/primitives";
import { ReviewCard } from "@/components/site/review-card";
import { CookiePreferencesButton } from "@/components/layout/cookie-preferences-button";
import { Heading, MessageMatch } from "@/components/landing/message-match";
import { LeadForm } from "@/components/landing/lead-form";

/**
 * Google Ads landing pages: /quote/rendering, /quote/walls, /quote/plastering.
 *
 * One template, content in `lib/landing.ts`. The site's header, nav and footer
 * are hidden here (see `HideOnLanding`) and replaced with a slim header, a
 * sticky mobile action bar and a minimal footer, so the only ways forward are
 * WhatsApp and the short form.
 */

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return landingPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};

  return {
    ...pageMetadata({
      title: page.metaTitle,
      description: page.metaDescription,
      path: `/quote/${page.slug}`,
    }),
    // Paid-traffic only: kept out of the index (and the sitemap) so these never
    // compete with the service pages in organic search. AdsBot ignores this.
    robots: { index: false, follow: true },
  };
}

const whatsappBtn =
  "items-center justify-center gap-[10px] bg-[#1f8f4e] font-semibold text-white transition-colors hover:bg-[#187a42]";

export default async function LandingPageRoute({ params }: Props) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();

  const whatsappHref = `${site.whatsappHref}?text=${encodeURIComponent(page.whatsappText)}`;
  const reviews = landingReviews(page.reviewTag);
  const variantProjects = Object.fromEntries(
    Object.entries(page.variants).map(([key, v]) => [key, v.project]),
  );

  return (
    <>
      {/* Slim header: logo (not a link out), rating, one action. */}
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-[10px]">
        <div className="container-1200 flex items-center justify-between gap-4 py-3">
          <Logo />
          <div className="flex items-center gap-5">
            <span className="hidden text-[13.5px] text-slate-ui wide:inline">
              <Stars className="mr-2 text-[14px]" />
              {reviewStats.checkatradeScore}/{reviewStats.checkatradeOutOf} from{" "}
              {reviewStats.checkatradeCount} Checkatrade reviews
            </span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${whatsappBtn} hidden px-5 py-[11px] text-[14.5px] nav:inline-flex`}
            >
              <MessageCircle className="size-[18px]" strokeWidth={1.75} aria-hidden />
              WhatsApp us
            </a>
          </div>
        </div>
      </header>

      <main className="pb-[76px] nav:pb-0">
        {/* Hero: the pitch on the left, the form on the right (below on mobile). */}
        <section className="bg-navy-gradient text-white">
          <div className="container-1200 grid grid-cols-1 items-start gap-10 py-10 nav:grid-cols-[1.05fr_0.95fr] nav:gap-14 nav:py-[64px]">
            <div>
              <Suspense fallback={<Heading eyebrow={page.eyebrow} h1={page.h1} />}>
                <MessageMatch eyebrow={page.eyebrow} h1={page.h1} variants={page.variants} />
              </Suspense>
              {/* Stacked on phones so each photo is full width; side by side from tablet up. */}
              {page.heroBeforeAfter && (
                <div className="mb-6 grid grid-cols-1 gap-[3px] border border-white/15 bg-white/15 sm:grid-cols-2">
                  {(["before", "after"] as const).map((when) => (
                    <div key={when} className="relative">
                      <Photo
                        src={page.heroBeforeAfter![when].src}
                        alt={page.heroBeforeAfter![when].alt}
                        ratio="3 / 2"
                        sizes="(min-width: 1224px) 295px, (min-width: 760px) 26vw, (min-width: 640px) 50vw, 100vw"
                        eager
                      />
                      <span className="absolute top-2 left-2 bg-navy px-2 py-[2px] text-[12px] font-semibold capitalize text-white nav:top-3 nav:left-3 nav:px-3 nav:py-1 nav:text-[12.5px]">
                        {when}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Rating straight under the promise: on a phone this is the
                  only proof that fits on the first screen. */}
              <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-on-navy">
                <Stars className="text-[16px]" />
                <span>
                  <strong className="font-semibold text-white">
                    {reviewStats.checkatradeScore}/{reviewStats.checkatradeOutOf}
                  </strong>{" "}
                  from {reviewStats.checkatradeCount} verified Checkatrade reviews
                </span>
              </p>
              <p className="mb-6 max-w-[600px] text-[17.5px] leading-[1.6] text-on-navy">
                {page.intro}
              </p>

              <div className="mb-4 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${whatsappBtn} inline-flex px-[26px] py-[15px] text-[16px]`}
                >
                  <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden />
                  WhatsApp us a photo
                </a>
                {/* On a phone the form is a long scroll away. */}
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center border border-white/35 px-[26px] py-[15px] text-[16px] font-semibold text-white hover:bg-white/10 nav:hidden"
                >
                  Book a free survey
                </a>
              </div>
              <p className="mb-7 text-[14px] leading-[1.6] text-on-navy-3">
                {page.priceLine}
              </p>

              <ul className="flex flex-col gap-[10px] text-[15.5px] text-on-navy">
                {[
                  "Free site survey and a written, itemised quote",
                  "Our own team, not a general builder or subcontractors",
                  "Homeowners across Cheshire and South Manchester",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-[3px] size-[18px] shrink-0 text-steel-light" strokeWidth={2.25} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              {page.heroImage && (
                <Photo
                  src={page.heroImage.src}
                  alt={page.heroImage.alt}
                  ratio="16 / 9"
                  sizes="(min-width: 1224px) 590px, (min-width: 760px) 50vw, 100vw"
                  className="mt-9 border border-white/15"
                />
              )}
            </div>

            <LeadForm
              slug={page.slug}
              campaign={page.campaign}
              title={page.formTitle}
              projectOptions={page.projectOptions}
              budgetOptions={page.budgetOptions}
              variantProjects={variantProjects}
              whatsappHref={whatsappHref}
            />
          </div>
        </section>

        <Section>
          <SectionHeading
            eyebrow="What we do"
            title="The projects we take on"
            intro="Whole projects, specified properly and finished to last."
          />
          <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-3">
            {page.services.map((service) => (
              <article key={service.title} className="border border-line bg-white">
                {service.beforeAfter ? (
                  <div className="grid grid-cols-2 gap-[2px] bg-line">
                    {(["before", "after"] as const).map((when) => (
                      <div key={when} className="relative">
                        <Photo
                          src={service.beforeAfter![when].src}
                          alt={service.beforeAfter![when].alt}
                          ratio="3 / 4"
                          sizes="(min-width: 1224px) 183px, (min-width: 760px) 16vw, 50vw"
                        />
                        <span className="absolute top-2 left-2 bg-navy px-2 py-[2px] text-[12px] font-semibold capitalize text-white">
                          {when}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  service.image && (
                    <Photo
                      src={service.image.src}
                      alt={service.image.alt}
                      ratio="3 / 2"
                      sizes="(min-width: 1224px) 366px, (min-width: 760px) 31vw, 100vw"
                    />
                  )
                )}
                <div className="p-7">
                  <h3 className="mb-[10px] text-[21px] font-semibold text-navy">{service.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-card-body">{service.body}</p>
                </div>
              </article>
            ))}
          </div>

          {page.beforeAfter && (
            <figure className="mt-12">
              <div className="grid grid-cols-2 gap-3 nav:gap-5">
                {(["before", "after"] as const).map((when) => (
                  <div key={when} className="relative">
                    <Photo
                      src={page.beforeAfter![when].src}
                      alt={page.beforeAfter![when].alt}
                      ratio="4 / 3"
                      sizes="(min-width: 1224px) 580px, 50vw"
                    />
                    <span className="absolute top-3 left-3 bg-navy px-3 py-1 text-[12.5px] font-semibold capitalize text-white">
                      {when}
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="mt-3 text-[14px] text-muted-ink">
                {page.beforeAfter.caption}. An AJP project.
              </figcaption>
            </figure>
          )}
        </Section>

        <Section tone="surface">
          <SectionHeading eyebrow="Verified reviews" title="What homeowners say" className="mb-8" />
          <div className="mb-10 flex flex-wrap items-center gap-5">
            <span className="font-serif text-[56px] font-semibold leading-none text-navy">
              {reviewStats.checkatradeScore}
            </span>
            <span className="text-[15px] leading-[1.5] text-body-2">
              <Stars className="text-[18px]" />
              <br />
              out of {reviewStats.checkatradeOutOf}, from {reviewStats.checkatradeCount}{" "}
              verified reviews on{" "}
              <a href={site.checkatradeUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-link underline">
                Checkatrade
              </a>
            </span>
          </div>
          {reviews.length > 0 && (
            <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-3">
              {reviews.map((review) => (
                <ReviewCard key={review.quote} review={review} variant="compact" />
              ))}
            </div>
          )}
        </Section>

        {/* Qualifying section: says plainly who this isn't for. */}
        <Section>
          <SectionHeading
            eyebrow="Is AJP right for you?"
            title="We're upfront about what we do"
            intro="We take on a limited number of projects each month so each one gets our full attention. That means being clear about the work we don't do."
          />
          <div className="grid grid-cols-1 gap-[26px] nav:grid-cols-2">
            <FitList title="We're a good fit if" items={page.goodFit} good />
            <FitList title="We're not the right fit for" items={page.notFit} />
          </div>
        </Section>

        <Section tone="surface">
          <SectionHeading
            eyebrow="How it works"
            title="From first visit to finished job"
            intro="The same four stages every time, so you always know what happens next."
          />
          <ProcessSteps steps={page.process} />
        </Section>


        <Section>
          <SectionHeading
            eyebrow="Where we work"
            title="Across Cheshire and South Manchester"
            intro="Chester is our western limit, and we don't work in Wales."
            className="mb-7"
          />
          <ul className="flex flex-wrap gap-2">
            {landingTowns.map((town) => (
              <li key={town} className="border border-line-5 bg-chip px-4 py-2 text-[14.5px] text-slate-ui">
                {town}
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="surface">
          <SectionHeading eyebrow="Questions" title="What homeowners ask us" />
          <Faqs faqs={page.faqs} />
        </Section>

        <section className="bg-navy-gradient text-white">
          <div className="container-1200 py-14 text-center nav:py-[76px]">
            <h2 className="mx-auto mb-4 max-w-[640px] text-[28px] font-medium leading-[1.12] nav:text-[36px]">
              Send us a photo of your house
            </h2>
            <p className="mx-auto mb-8 max-w-[560px] text-[16.5px] leading-[1.6] text-on-navy">
              Tell us what you have in mind and we&rsquo;ll come back with honest
              advice. Or book a free survey and get a
              written quote.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${whatsappBtn} inline-flex px-[26px] py-[15px] text-[16px]`}
              >
                <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden />
                WhatsApp us
              </a>
              <a
                href="#quote"
                className="inline-flex items-center border border-white/35 px-[26px] py-[15px] text-[16px] font-semibold text-white hover:bg-white/10"
              >
                Book a free survey
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy-deep pb-[96px] text-[13px] text-[#7386a0] nav:pb-0">
        <div className="container-1200 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-6">
          <span>
            © {new Date().getFullYear()} {site.name} · Specialist rendering and brickwork
          </span>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href={site.emailHref} className="hover:text-white">
              {site.email}
            </a>
            <Link href="/privacy" className="hover:text-white">
              Privacy &amp; cookies
            </Link>
            <CookiePreferencesButton className="hover:text-white" />
          </span>
        </div>
      </footer>

      {/* Sticky action bar on phones, where most ad clicks land. */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-line bg-white p-2 pb-[max(8px,env(safe-area-inset-bottom))] nav:hidden">
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`${whatsappBtn} flex h-[50px] text-[15.5px]`}>
          <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden />
          WhatsApp
        </a>
        <a href="#quote" className="flex h-[50px] items-center justify-center bg-navy text-[15.5px] font-semibold text-white">
          Free survey
        </a>
      </div>
    </>
  );
}

function FitList({ title, items, good }: { title: string; items: string[]; good?: boolean }) {
  const Icon = good ? Check : X;
  return (
    <div className="border border-line bg-white p-7">
      <h3 className="mb-4 text-[21px] font-semibold text-navy">{title}</h3>
      <ul className="flex flex-col">
        {items.map((item) => (
          <li key={item} className="flex gap-3 border-t border-line py-3 text-[15.5px] leading-[1.55] text-body first:border-t-0">
            <Icon
              className={`mt-[3px] size-[18px] shrink-0 ${good ? "text-[#1f8f4e]" : "text-destructive"}`}
              strokeWidth={2.25}
              aria-hidden
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
