import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Branded call-to-action link. Square corners, generous padding — matches the
 * button treatments in the design across the navy and light sections.
 */
const ctaVariants = cva(
  "inline-flex items-center justify-center font-semibold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel",
  {
    variants: {
      variant: {
        // Navy solid — primary action on light backgrounds
        navy: "bg-navy text-white hover:bg-[#1c3a5e]",
        // White solid — primary action on navy backgrounds
        light: "bg-white text-navy hover:bg-[#eef1f5]",
        // Transparent with light border — secondary on navy
        "ghost-light":
          "border border-white/35 text-white hover:bg-white/10",
        // Transparent with grey border — secondary on light
        outline: "border border-line-4 text-navy hover:bg-surface",
      },
      size: {
        sm: "px-[22px] py-[11px] text-[14.5px]",
        md: "px-[26px] py-[13px] text-[14.5px]",
        lg: "px-[30px] py-[15px] text-[15.5px]",
      },
    },
    defaultVariants: { variant: "navy", size: "md" },
  },
);

type CTAProps = React.ComponentProps<"a"> & VariantProps<typeof ctaVariants>;

export function CTA({ className, variant, size, ...props }: CTAProps) {
  return (
    <a className={cn(ctaVariants({ variant, size }), className)} {...props} />
  );
}

/**
 * Reassurance line that sits directly beneath a primary CTA.
 *
 * The phone route was removed at the client's request, so every button on the
 * site now points at the enquiry form. That makes the button a bigger ask than
 * it used to be — a form takes longer than a tap on a number — so this answers
 * the two objections a quick call used to settle ("what will this cost me?" and
 * "how long before somebody gets back to me?") at the point of commitment.
 *
 * Kept next to `CTA` rather than in `primitives.tsx` because the two are always
 * used together, and the promises here are only true while the form is the
 * primary route.
 */
export function CtaAssurance({
  tone = "light",
  className,
}: {
  /** `light` on the navy bands, `dark` on light sections. */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[13.5px] leading-[1.65]",
        tone === "light" ? "text-on-navy-3" : "text-muted-ink",
        className,
      )}
    >
      <span className="block">Free site visit &middot; no obligation</span>
      <span className="block">We reply within one working day</span>
    </p>
  );
}
