"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";

/** Sticky header with translucent blur; gains a subtle shadow once scrolled. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-white/92 backdrop-blur-[10px] transition-shadow",
        scrolled && "shadow-[0_6px_20px_-12px_rgba(20,39,63,0.35)]",
      )}
    >
      <div className="container-1200 flex items-center justify-between gap-6 py-4">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-[30px] text-[15px] font-medium nav:flex">
          {nav.map((item) => {
            const children = "children" in item ? item.children : undefined;

            return (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 py-2 transition-colors hover:text-navy",
                    isActive(item.href) ? "text-navy" : "text-slate-ui",
                  )}
                >
                  {item.label}
                  {children && (
                    <ChevronDown
                      className="size-[15px] opacity-60 transition-transform group-hover:rotate-180"
                      aria-hidden
                    />
                  )}
                </Link>

                {/* Dropdown: hidden until hover/focus within, so the service
                    pages stay one click from anywhere on the site. */}
                {children && (
                  <div className="invisible absolute top-full left-0 w-[240px] border border-line bg-white opacity-0 shadow-[0_18px_40px_-20px_rgba(20,39,63,0.45)] transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-5 py-[13px] text-[14.5px] text-slate-ui transition-colors hover:bg-surface hover:text-navy"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={site.phoneHref}
            className="hidden border border-line-4 px-[22px] py-[11px] text-[14.5px] font-semibold leading-none tracking-[0.01em] text-navy transition-colors hover:bg-surface nav:inline-block"
          >
            {site.callLabel}
          </a>
          <Link
            href="/contact"
            className="hidden bg-navy px-[22px] py-[11px] text-[14.5px] font-semibold tracking-[0.01em] text-white transition-colors hover:bg-[#1c3a5e] nav:inline-block"
          >
            Get a quote
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
