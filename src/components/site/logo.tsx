import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The client's real wordmark (`public/images/logo.png`), trimmed of its
 * transparent padding so spacing is controlled here rather than baked into the
 * file.
 *
 * The artwork is flat charcoal (#323232) on transparent — effectively line art
 * rather than a photograph. Two consequences:
 *
 * 1. `quality={90}` (allow-listed in `next.config.ts` — Next 16 rejects any
 *    quality not on that list). The default of 75 puts visible ringing
 *    artefacts around crisp letterform edges when re-encoded to WebP. Because
 *    the image is monochrome it still compresses to a few KB at 90, so the
 *    extra quality is essentially free here.
 * 2. The `footer` variant reverses it to white with `brightness(0) invert(1)`
 *    so it reads on the navy footer. CSS filters act on the colour channels
 *    only, so the anti-aliased alpha edges survive intact and it stays sharp.
 *
 * The master is 1080px wide; the largest we ever render is ~207px, so even at
 * 3× device pixel ratio (622px) we're downscaling rather than upscaling.
 */

/** Intrinsic size of the trimmed master, used to preserve the aspect ratio. */
const LOGO = { width: 1080, height: 198 } as const;

export function Logo({
  variant = "header",
  className,
}: {
  variant?: "header" | "footer";
  className?: string;
}) {
  const footer = variant === "footer";

  return (
    <Image
      src="/images/logo.png"
      alt="AJP Contractor Ltd — Rendering & Brickwork Specialists"
      width={LOGO.width}
      height={LOGO.height}
      quality={90}
      // The header logo is above the fold on every page; the footer one never
      // is. (`priority` is deprecated in Next 16 in favour of these two.)
      loading={footer ? "lazy" : "eager"}
      fetchPriority={footer ? "auto" : "high"}
      sizes={
        footer ? "196px" : "(min-width: 760px) 207px, 180px"
      }
      className={cn(
        "w-auto",
        footer
          ? "h-[36px] [filter:brightness(0)_invert(1)]"
          : "h-[33px] nav:h-[38px]",
        className,
      )}
    />
  );
}
