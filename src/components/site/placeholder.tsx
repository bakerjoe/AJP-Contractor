import { cn } from "@/lib/utils";

/**
 * Striped grey placeholder standing in for photography that will be supplied
 * later. Mirrors the monospace-labelled boxes in the design handoff so the
 * layout reads correctly before real images land.
 */
export function Placeholder({
  label,
  ratio = "16 / 11",
  className,
  labelClassName,
}: {
  label: string;
  ratio?: string;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <div
      className={cn(
        "img-placeholder flex items-center justify-center text-center",
        className,
      )}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={label}
    >
      <span
        className={cn(
          "px-3 font-mono text-[11.5px] text-[#93a0b2]",
          labelClassName,
        )}
      >
        [ {label} ]
      </span>
    </div>
  );
}
