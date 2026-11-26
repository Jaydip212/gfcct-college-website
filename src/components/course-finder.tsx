"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Search } from "lucide-react";

const chips = [
  { label: "Undergraduate", href: "/courses?level=undergraduate" },
  { label: "Postgraduate", href: "/courses?level=postgraduate" },
  { label: "Computer Science", href: "/courses?q=computer" },
  { label: "Admissions", href: "/admissions" },
];

interface CourseFinderProps {
  className?: string;
  initialQuery?: string;
  /** "float" on the homepage hero, "panel" when embedded in a page. */
  variant?: "float" | "panel";
}

export function CourseFinder({ className = "", initialQuery = "", variant = "float" }: CourseFinderProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/courses?q=${encodeURIComponent(q)}` : "/courses");
  }

  return (
    <div
      className={`rounded-[22px] bg-white p-6 ring-1 ring-ink/5 ${
        variant === "float" ? "shadow-[0_36px_80px_-40px_rgba(7,43,39,0.55)]" : "shadow-card"
      } ${className}`}
    >
      <h2 className="font-serif text-[23px] font-medium leading-none tracking-[-0.01em] text-ink">
        Find Your Course
      </h2>

      <form onSubmit={onSubmit} className="mt-5" role="search">
        <label htmlFor="course-finder-input" className="sr-only">
          What do you want to study?
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-ink-soft"
            strokeWidth={1.7}
          />
          <input
            id="course-finder-input"
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="What do you want to study?"
            autoComplete="off"
            className="h-[52px] w-full rounded-xl border border-line bg-cream/50 pl-11 pr-4 text-[14px] text-ink placeholder:text-ink-soft/75 focus:border-pine/40 focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="mt-3 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-deep text-[13.5px] font-medium text-cream transition-colors hover:bg-pine"
        >
          Explore Courses
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-6 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-soft">Browse Courses</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <Link
            key={chip.label}
            href={chip.href}
            className="rounded-full border border-line px-3.5 py-1.5 text-[12px] text-ink/80 transition-colors hover:border-ink/30 hover:bg-cream-2 hover:text-ink"
          >
            {chip.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
