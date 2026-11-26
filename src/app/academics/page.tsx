import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, FileText, Layers } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow, SectionHeading, TextLink } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";
import { departments } from "@/data/departments";
import { getCourses } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Academics",
  description:
    "Academic programmes, departments and course structure at GFCCT Akluj â€” BCA, B.Sc. (ECS) and M.Sc. (Computer Science) under Solapur University.",
  path: "/academics",
});

const academicResources = [
  {
    title: "Academic calendar",
    description: "Term dates, examination windows and college holidays as published by the office.",
    href: "https://gfcct.in/academic-calendar/",
    icon: CalendarDays,
  },
  {
    title: "Time table",
    description: "Current class time tables for undergraduate and postgraduate batches.",
    href: "https://gfcct.in/time-table/",
    icon: Clock3,
  },
  {
    title: "Curriculum",
    description: "Syllabus and curriculum documents for each programme.",
    href: "https://gfcct.in/curriculum/",
    icon: Layers,
  },
  {
    title: "Internal examination",
    description: "Internal assessment schedule and examination notices.",
    href: "https://gfcct.in/internal-exam/",
    icon: FileText,
  },
];

export default async function AcademicsPage() {
  const courses = await getCourses();

  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="One campus, three computing degrees."
        lead={`Academic life at GFCCT runs through three departments, all affiliated to ${site.affiliation}. Teaching combines university syllabus with department practicals, projects and internal assessment.`}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Academics" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/courses">Compare programmes</ButtonLink>
          <ButtonLink href="/departments" variant="outline">
            Departments
          </ButtonLink>
        </div>
      </PageHeader>

      <section aria-labelledby="programmes" className="py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Programmes"
            title={<span id="programmes">Two levels of study</span>}
            lead="Each programme is delivered by a dedicated department, with its own head of department and teaching team."
          />

          <div className="mt-10 divide-y divide-line border-y border-line">
            {courses.map((course, index) => (
              <Reveal key={course.id}>
                <div className="grid gap-4 py-7 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8">
                  <p className="font-serif text-[1.9rem] leading-none text-ink/25">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="font-serif text-[1.4rem] font-medium text-ink">
                      <Link href={`/courses/${course.slug}`} className="hover:text-pine">
                        {course.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[13px] text-ink-soft">
                      {course.levelLabel} Â· {course.duration} Â· Intake {course.intake}
                    </p>
                    <p className="mt-1.5 max-w-[62ch] text-[13px] leading-relaxed text-ink-soft">
                      {course.eligibility}
                    </p>
                  </div>
                  <TextLink href={`/courses/${course.slug}`} className="shrink-0 text-[12.5px]">
                    Course details
                  </TextLink>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="departments" className="border-t border-line/80 py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Departments"
            title={<span id="departments">Where the teaching happens</span>}
            lead="Three departments, each with a head of department, laboratory provision and its own co-curricular activity."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {departments.map((department, index) => (
              <Reveal key={department.id} delay={index * 70} as="article" className="h-full">
                <Link
                  href={`/departments/${department.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-[#fcfaf3] p-6 transition-all hover:-translate-y-1 hover:border-ink/20"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                    Department {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-serif text-[1.3rem] leading-snug text-ink">{department.name}</h3>
                  <p className="mt-2 text-[12px] text-ink-soft">{department.hod.name}</p>
                  <ul className="mt-4 space-y-1.5">
                    {department.focusAreas.slice(0, 3).map((area) => (
                      <li key={area} className="text-[12.5px] text-ink-soft">
                        Â· {area}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink">
                    Department page
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="resources" className="border-t border-line/80 py-16 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <Eyebrow>Academic office</Eyebrow>
              <h2
                id="resources"
                className="mt-4 font-serif text-[clamp(1.9rem,3.2vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink"
              >
                Schedules and examination notices.
              </h2>
              <p className="mt-4 max-w-[40ch] text-[14.5px] leading-relaxed text-ink-soft">
                Day-to-day academic documents stay with the college office. The links open the official
                pages published on gfcct.in.
              </p>

              <p className="mt-6 text-[12px] leading-relaxed text-ink-soft">
                Dates and circulars change each term â€” always check the official page before acting on a
                schedule.
              </p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2">
              {academicResources.map((resource, index) => {
                const Icon = resource.icon;
                return (
                  <Reveal key={resource.title} delay={index * 60} className="h-full">
                    <a
                      href={resource.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-2xl border border-line bg-[#fcfaf3] p-6 transition-colors hover:border-ink/25"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-pine/10 text-pine">
                        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <h3 className="mt-4 font-serif text-[1.15rem] text-ink">{resource.title}</h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{resource.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[11.5px] text-pine">
                        Open official page
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
