import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/page-shell";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumb: { label: string; href?: string }[];
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, lead, breadcrumb, children }: PageHeaderProps) {
  return (
    <header className="border-b border-line/80 bg-cream">
      <Container className="pb-12 pt-8 lg:pb-16 lg:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-soft">
            {breadcrumb.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                {index > 0 ? <ChevronRight aria-hidden="true" className="h-3 w-3 text-ink-soft/50" /> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-ink">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink/80">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="mt-10 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-pine">
          <span aria-hidden="true" className="h-px w-7 bg-gold" />
          {eyebrow}
        </p>

        <h1 className="mt-4 max-w-[24ch] font-serif text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.03] tracking-[-0.02em] text-ink">
          {title}
        </h1>

        {lead ? (
          <p className="mt-5 max-w-[62ch] text-[15.5px] leading-relaxed text-ink-soft">{lead}</p>
        ) : null}

        {children}
      </Container>
    </header>
  );
}
