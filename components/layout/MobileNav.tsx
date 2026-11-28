"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/types";

export function MobileNav({ items, current, cta }: { items: NavItem[]; current: string; cta: NavItem }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center rounded-tag border border-white/30 text-white group-data-[theme=light]:border-ink/20 group-data-[theme=light]:text-ink"
      >
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-4 top-[112px] rounded-card border border-white/15 bg-forest p-3 shadow-lg sm:inset-x-8"
        >
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-tag px-3 font-semibold text-white aria-[current=page]:text-sun"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            onClick={() => setOpen(false)}
            className="mt-2 flex min-h-11 items-center justify-center rounded-tag bg-white px-5 font-semibold text-ink"
          >
            {cta.label}
          </Link>
        </nav>
      )}
    </div>
  );
}
