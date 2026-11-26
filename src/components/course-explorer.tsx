"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CourseCard } from "@/components/cards/course-card";
import type { Course } from "@/types/content";

interface CourseExplorerProps {
  courses: Course[];
  initialQuery?: string;
  initialLevel?: string;
}

const levels = [
  { value: "all", label: "All programmes" },
  { value: "undergraduate", label: "Undergraduate" },
  { value: "postgraduate", label: "Postgraduate" },
];

export function CourseExplorer({ courses, initialQuery = "", initialLevel = "all" }: CourseExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [level, setLevel] = useState(
    levels.some((item) => item.value === initialLevel) ? initialLevel : "all",
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return courses.filter((course) => level === "all" || course.level === level);
    }

    const terms = q.split(/\s+/);
    return courses
      .filter((course) => level === "all" || course.level === level)
      .map((course) => {
        const name = `${course.name} ${course.shortName}`.toLowerCase();
        const body = `${course.departmentName} ${course.learningAreas.join(" ")}`.toLowerCase();
        const eligibility = course.eligibility.toLowerCase();

        let score = 0;
        for (const term of terms) {
          if (name.includes(term)) score += 3;
          else if (body.includes(term)) score += 2;
          else if (eligibility.includes(term)) score += 1;
          else return { course, score: 0 };
        }
        return { course, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.course);
  }, [courses, query, level]);

  function syncUrl(nextQuery: string, nextLevel: string) {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextLevel !== "all") params.set("level", nextLevel);
    const search = params.toString();
    window.history.replaceState(null, "", search ? `/courses?${search}` : "/courses");
  }

  function reset() {
    setQuery("");
    setLevel("all");
    syncUrl("", "all");
  }

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-2xl border border-line bg-[#fcfaf3] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-[380px]">
          <label htmlFor="course-search" className="sr-only">
            Search programmes
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            strokeWidth={1.7}
          />
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              syncUrl(event.target.value, level);
            }}
            placeholder="Search by programme, subject or eligibility"
            className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-9 text-[13.5px] text-ink placeholder:text-ink-soft/70 focus:border-pine/40 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                syncUrl("", level);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by level">
          <SlidersHorizontal aria-hidden="true" className="mr-1 hidden h-3.5 w-3.5 text-ink-soft sm:block" />
          {levels.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={level === item.value}
              onClick={() => {
                setLevel(item.value);
                syncUrl(query, item.value);
              }}
              className={`rounded-full border px-4 py-2 text-[12.5px] transition-colors ${
                level === item.value
                  ? "border-deep bg-deep text-cream"
                  : "border-line text-ink/75 hover:border-ink/30 hover:bg-cream-2"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-[12.5px] text-ink-soft">
          {filtered.length} {filtered.length === 1 ? "programme" : "programmes"}
          {query ? ` matching “${query}”` : ""}
        </p>
        {query || level !== "all" ? (
          <button type="button" onClick={reset} className="text-[12.5px] text-ink underline underline-offset-4">
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-[#fcfaf3] p-10 text-center">
          <p className="font-serif text-xl text-ink">No programme matches that search.</p>
          <p className="mt-2 text-[13.5px] text-ink-soft">
            Try “BCA”, “computer”, “science” or clear the filters to see all three programmes.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded-full bg-deep px-5 py-2.5 text-[12.5px] font-medium text-cream"
          >
            Show all programmes
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
