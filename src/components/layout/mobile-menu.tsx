"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";

/** Hamburger + slide-over navigation shown below the 760px breakpoint. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="flex size-10 items-center justify-center text-navy nav:hidden"
      >
        <Menu className="size-6" strokeWidth={1.75} />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[300px] gap-0 overflow-y-auto border-line p-0"
      >
        <SheetHeader className="border-b border-line p-6">
          <SheetTitle asChild>
            <span>
              <Logo />
            </span>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col p-2">
          {nav.map((item) => {
            const children = "children" in item ? item.children : undefined;

            return (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block px-4 py-3 text-[16px] font-medium text-slate-ui hover:bg-surface hover:text-navy"
                >
                  {item.label}
                </Link>
                {/* Service pages listed inline rather than behind a toggle —
                    fewer taps, and they're the pages people arrive looking for. */}
                {children && (
                  <div className="mb-1 ml-4 flex flex-col border-l border-line pl-4">
                    {children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={close}
                        className="py-[9px] text-[14.5px] text-body-2 hover:text-navy"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            href="/areas-we-cover"
            onClick={close}
            className="block px-4 py-3 text-[16px] font-medium text-slate-ui hover:bg-surface hover:text-navy"
          >
            Areas We Cover
          </Link>
        </nav>
        <div className="mt-auto flex flex-col gap-3 border-t border-line p-6">
          <a
            href={site.phoneHref}
            className="border border-line-4 px-[22px] py-[13px] text-center text-[14.5px] font-semibold text-navy hover:bg-surface"
          >
            {site.callLabel}
          </a>
          <Link
            href="/contact"
            onClick={close}
            className="bg-navy px-[22px] py-[13px] text-center text-[14.5px] font-semibold text-white hover:bg-[#1c3a5e]"
          >
            Get a quote
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
