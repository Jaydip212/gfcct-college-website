import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-pine ${className}`}
    >
      <span aria-hidden="true" className="h-px w-7 bg-gold" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "split";
  className?: string;
}

export function SectionHeading({ eyebrow, title, lead, align = "split", className = "" }: SectionHeadingProps) {
  return (
    <div
      className={`${
        align === "split"
          ? "grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16"
          : "flex flex-col gap-5"
      } ${className}`}
    >
      <div className="max-w-[30ch]">
        {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
        <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink">
          {title}
        </h2>
      </div>
      {lead ? (
        <p className="max-w-[46ch] text-[15.5px] leading-relaxed text-ink-soft lg:pb-2">{lead}</p>
      ) : null}
    </div>
  );
}

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export function TextLink({ href, children, className = "", external }: TextLinkProps) {
  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-pine ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-pine ${className}`}
    >
      {content}
    </Link>
  );
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost" | "gold";
  className?: string;
  external?: boolean;
}

export function ButtonLink({ href, children, variant = "solid", className = "", external }: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-medium tracking-[0.01em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
    solid: "bg-deep text-cream hover:bg-pine hover:shadow-[0_10px_30px_-16px_rgba(7,43,39,0.8)]",
    outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream",
    ghost: "text-ink hover:text-pine",
    gold: "bg-gold text-ink hover:bg-gold-soft",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Rule({ className = "" }: { className?: string }) {
  return <hr className={`border-0 border-t border-line/80 ${className}`} />;
}
