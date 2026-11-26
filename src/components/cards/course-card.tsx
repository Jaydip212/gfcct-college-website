import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Course } from "@/types/content";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-[#fcfaf3] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_24px_50px_-36px_rgba(7,43,39,0.55)]">
      <div className="flex items-center justify-between gap-3 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-soft">
        <span>{course.levelLabel}</span>
        <span>{course.durationYears} years</span>
      </div>

      <h3 className="mt-6 font-serif text-[1.7rem] font-medium leading-tight tracking-[-0.01em] text-ink">
        <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {course.shortName}
        </Link>
      </h3>
      <p className="mt-1 text-[13.5px] text-ink-soft">{course.name}</p>

      <p className="mt-5 line-clamp-3 text-[13.5px] leading-relaxed text-ink-soft">{course.eligibility}</p>

      <div className="mt-auto flex items-end justify-between gap-4 border-t border-line/80 pt-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-ink-soft/80">Sanctioned intake</p>
          <p className="mt-1 font-serif text-2xl leading-none text-ink">{course.intake}</p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition-colors group-hover:border-deep group-hover:bg-deep group-hover:text-cream">
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}
