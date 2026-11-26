"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { departments } from "@/data/departments";
import type { FacultyMember } from "@/types/content";

const filters = [
  { value: "all", label: "All departments" },
  ...departments.map((department) => ({ value: department.slug, label: department.shortName })),
  { value: "principal", label: "Principal's Office" },
];

function initials(name: string) {
  return name
    .replace(/(Dr\.|Prof\.|Mr\.|Mrs\.|Miss\.)/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function FacultyDirectory({ members }: { members: FacultyMember[] }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((member) => {
      const matchesDepartment = department === "all" || member.departmentSlug === department;
      if (!matchesDepartment) return false;
      if (!q) return true;
      return `${member.name} ${member.departmentName} ${member.designation}`.toLowerCase().includes(q);
    });
  }, [members, query, department]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-[340px]">
          <label htmlFor="faculty-search" className="sr-only">
            Search faculty by name or department
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            strokeWidth={1.7}
          />
          <input
            id="faculty-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name"
            className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-4 text-[13.5px] text-ink placeholder:text-ink-soft/70 focus:border-pine/40 focus:outline-none"
          />
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar" role="group" aria-label="Filter faculty by department">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={department === filter.value}
              onClick={() => setDepartment(filter.value)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[12px] transition-colors ${
                department === filter.value
                  ? "border-deep bg-deep text-cream"
                  : "border-line text-ink/75 hover:border-ink/30 hover:bg-cream-2"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-5 text-[12.5px] text-ink-soft">
        {filtered.length} {filtered.length === 1 ? "member" : "members"}
      </p>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => (
          <li
            key={member.id}
            className="flex items-start gap-4 rounded-2xl border border-line bg-[#fcfaf3] p-4"
          >
            <span
              aria-hidden="true"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pine/10 font-serif text-[15px] text-pine"
            >
              {initials(member.name)}
            </span>
            <div className="min-w-0">
              <p className="text-[14px] font-medium leading-snug text-ink">
                {member.honorific} {member.name}
              </p>
              <p className="mt-0.5 text-[12px] text-ink-soft">
                {member.designation} · {member.departmentName}
              </p>
              {member.profileUrl ? (
                <a
                  href={member.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] text-pine hover:text-ink"
                >
                  Profile
                  <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-8 text-center text-[13.5px] text-ink-soft">
          No faculty member matches “{query}”.
        </p>
      ) : null}
    </div>
  );
}
