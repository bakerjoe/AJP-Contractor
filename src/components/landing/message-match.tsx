"use client";

import { useSearchParams } from "next/navigation";
import { Eyebrow } from "@/components/site/primitives";
import { defaultArea, townFromParam, type LandingVariant } from "@/lib/landing";

/**
 * The landing-page eyebrow and H1, rewritten to echo the ad group that sent
 * the visitor: `?v=extension&area=wilmslow` → "Rendering for new extensions in
 * Wilmslow". Unknown values fall back to the page's own heading.
 *
 * Rendered inside a Suspense boundary (see the page), so the prerendered HTML
 * carries the default heading and the matched one swaps in on hydration.
 */
export function MessageMatch({
  eyebrow,
  h1,
  variants,
}: {
  eyebrow: string;
  h1: string;
  variants: Record<string, LandingVariant>;
}) {
  const params = useSearchParams();
  const variant = variants[params.get("v") ?? ""];
  const town = townFromParam(params.get("area"));

  // A town on its own (no variant) still gets a local heading via `town`.
  const chosen = variant ?? (town ? variants.town : undefined);
  const heading = chosen ? chosen.h1.replace("{area}", town ?? defaultArea) : h1;

  return <Heading eyebrow={chosen?.eyebrow ?? eyebrow} h1={heading} />;
}

export function Heading({ eyebrow, h1 }: { eyebrow: string; h1: string }) {
  return (
    <>
      <Eyebrow tone="light" className="mb-[18px]">
        {eyebrow}
      </Eyebrow>
      <h1 className="mb-[20px] text-[34px] font-medium leading-[1.08] tracking-[-0.01em] text-white nav:text-[48px]">
        {h1}
      </h1>
    </>
  );
}
