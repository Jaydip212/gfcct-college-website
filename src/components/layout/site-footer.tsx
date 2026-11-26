import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { officialLinks, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-deep text-cream">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-cream">
                <Image src="/images/gfcct-logo.png" alt="" width={32} height={34} className="h-8 w-auto" />
              </span>
              <div>
                <p className="font-serif text-xl leading-none">Greenfingers</p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-cream/70">
                  College of Computer &amp; Technology
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-[34ch] text-[13.5px] leading-relaxed text-cream/70">
              A computer education campus in Akluj, Maharashtra, run by {site.trustName} and affiliated to{" "}
              {site.affiliation}.
            </p>

            <address className="mt-6 space-y-2.5 text-[13px] not-italic text-cream/75">
              <span className="flex gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {site.address.line1},<br />
                  {site.address.line2}, {site.address.district} {site.address.pin}
                </span>
              </span>
              <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-cream">
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
                {site.phone}
              </a>
              <a href={site.emailHref} className="flex items-center gap-2.5 hover:text-cream">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
                {site.email}
              </a>
            </address>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold">{group.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] text-cream/75 transition-colors hover:text-cream"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[13px] text-cream/75 transition-colors hover:text-cream"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-cream/15 pt-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {officialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11.5px] text-cream/70 transition-colors hover:text-cream"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="ml-1 inline h-3 w-3" />
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-cream/10 pt-6 text-[11.5px] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Â© {new Date().getFullYear()} {site.legalName}. All rights reserved.
            </p>
            <p className="max-w-[52ch] sm:text-right">
              Redesign concept â€” not the official website. Photography and institutional content belong to GFCCT.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
