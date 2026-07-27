import { cn } from "@/lib/utils";

/**
 * Small, repeated brand primitives: section eyebrow labels, the rotated-square
 * "diamond" bullet, and star ratings. Kept here so every section stays terse.
 */

export function Eyebrow({
  children,
  tone = "steel",
  className,
}: {
  children: React.ReactNode;
  /** `steel` on light sections, `light` on navy sections. */
  tone?: "steel" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block text-[12.5px] font-semibold uppercase tracking-[0.2em]",
        tone === "steel" ? "text-steel" : "text-steel-light",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Diamond({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block size-[7px] rotate-45 bg-steel", className)}
    />
  );
}

export function Stars({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "gold-navy";
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "tracking-[1px]",
        tone === "gold" ? "text-gold" : "text-gold-navy",
        className,
      )}
    >
      ★★★★★
    </span>
  );
}
