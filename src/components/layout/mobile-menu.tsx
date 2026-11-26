"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { site } from "@/data/site";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}

const secondaryLinks = [
  { label: "All programmes", href: "/courses" },
  { label: "Departments", href: "/departments" },
  { label: "Faculty", href: "/faculty" },
  { label: "Placements", href: "/placements" },
  { label: "NAAC & IQAC", href: "/naac-iqac" },
  { label: "Contact", href: "/contact" },
];

export function MobileMenu({ open, onClose, onSearch }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-50 flex flex-col bg-cream lg:hidden"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-pine">Menu</span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink"
        >
          <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-10 pt-6">
        <nav aria-label="Mobile primary">
          <ul className="flex flex-col">
            {primaryNav.map((item, index) => (
              <li key={item.href} className="border-b border-line/70">
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-baseline justify-between py-4 font-serif text-[1.7rem] leading-none tracking-[-0.01em] text-ink"
                >
                  {item.label}
                  <span className="font-sans text-[10px] font-medium tracking-[0.16em] text-ink-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => {
            onClose();
            onSearch();
          }}
          className="mt-6 flex w-full items-center gap-3 rounded-full border border-line px-5 py-3 text-left text-sm text-ink-soft"
        >
          <Search aria-hidden="true" className="h-4 w-4" />
          Search courses, faculty, notices
        </button>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2">
          {secondaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="py-1 text-[13.5px] text-ink-soft"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-deep p-5 text-cream">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Admissions open</p>
          <p className="mt-2 font-serif text-xl leading-snug">Apply for the 2026–27 academic year</p>
          <Link
            href="/admissions"
            onClick={onClose}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[13px] font-medium text-ink"
          >
            Start an enquiry <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <a href={site.phoneHref} className="mt-6 block text-sm text-ink-soft">
          {site.phone}
        </a>
        <a href={site.emailHref} className="mt-1 block text-sm text-ink-soft">
          {site.email}
        </a>
      </div>
    </div>
  );
}
