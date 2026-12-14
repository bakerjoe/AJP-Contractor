import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A real project photograph in a fixed-ratio frame. Takes the place of
 * `Placeholder` wherever the client's photography has landed, keeping the same
 * shape so the page layout is unchanged.
 *
 * The photographs are ordinary 4:3 phone shots, so the frame crops rather than
 * letterboxes — `sizes` therefore has to describe the *rendered* width of the
 * slot, not the file, or the browser fetches a variant that's too small.
 */
export function Photo({
  src,
  alt,
  ratio = "16 / 11",
  sizes,
  className,
  eager,
}: {
  src: string;
  alt: string;
  ratio?: string;
  sizes: string;
  className?: string;
  /** Above-the-fold hero shots: fetched straight away, at high priority. */
  eager?: boolean;
}) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      />
    </div>
  );
}
