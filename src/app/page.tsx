import { layoutFlags } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Services } from "@/components/sections/services";
import { WhyAJP } from "@/components/sections/why-ajp";
import { Projects } from "@/components/sections/projects";
import { Reviews } from "@/components/sections/reviews";
import { Areas } from "@/components/sections/areas";
import { Enquiry } from "@/components/sections/enquiry";

/** Homepage. The header, footer and top bar now live in `app/layout.tsx`. */
export default function Home() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([])} />
      <Hero />
      <TrustStrip />
      <Services />
      <WhyAJP />
      <Projects />
      <Reviews />
      {layoutFlags.showAreas && <Areas />}
      <Enquiry />
    </main>
  );
}
