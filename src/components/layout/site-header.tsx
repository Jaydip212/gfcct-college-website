"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SearchDialog } from "@/components/layout/search-dialog";
import { primaryNav } from "@/data/navigation";
import { site } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  // Overlay state is tied to the pathname it was opened on, so a route change
  // closes it without a setState-in-effect loop.
  const [overlay, setOverlay] = useState({ path: pathname, menu: false, search: false });
  const menuOpen = overlay.menu && overlay.path === pathname;
  const searchOpen = overlay.search && overlay.path === pathname;

  const openMenu = () => setOverlay({ path: pathname, menu: true, search: false });
  const openSearch = () => setOverlay({ path: pathname, menu: false, search: true });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur-md supports-[backdrop-filter]:bg-cream/75">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.shortName} home`}>
          <Image
            src="/images/gfcct-logo.png"
            alt=""
            width={38}
            height={40}
            className="h-10 w-auto"
            priority
          />
          <span className="flex flex-col">
            <span className="font-serif text-[19px] font-semibold leading-none tracking-[-0.01em] text-ink">
              Greenfingers
            </span>
            <span className="mt-1.5 text-[9px] font-medium uppercase leading-none tracking-[0.15em] text-ink-soft sm:text-[9.5px]">
              College of Computer &amp; Technology · Akluj
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative text-[13px] font-medium tracking-[0.01em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:text-ink hover:after:w-full ${
                isActive(item.href) ? "text-ink after:w-full" : "text-ink/75"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search the website"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink/80 transition-colors hover:border-ink/30 hover:bg-cream-2 hover:text-ink"
          >
            <Search aria-hidden="true" className="h-[17px] w-[17px]" strokeWidth={1.7} />
          </button>

          <Link
            href="/admissions"
            className="hidden rounded-full bg-deep px-5 py-2.5 text-[13px] font-medium text-cream transition-colors hover:bg-pine sm:inline-flex"
          >
            Admissions 2026–27
          </Link>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-cream-2 lg:hidden"
          >
            <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setOverlay((current) => ({ ...current, menu: false }))}
        onSearch={openSearch}
      />
      <SearchDialog
        open={searchOpen}
        onClose={() => setOverlay((current) => ({ ...current, search: false }))}
      />
    </header>
  );
}
