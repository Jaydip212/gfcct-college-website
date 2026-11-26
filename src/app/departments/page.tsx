import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { departments } from "@/data/departments";
import { getCourses } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Departments",
  description:
    "The three academic departments at GFCCT Akluj â€” Computer Application, Entire Computer Science and Computer Science â€” with heads of department and programmes.",
  path: "/departments",
});

export default async function DepartmentsPage() {
  const courses = await getCourses();

  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Three departments, one computing campus."
        lead="Each programme at GFCCT belongs to a department with its own head, teaching team, laboratory provision and co-curricular calendar."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Departments" }]}
      />

      <section className="py-16 lg:py-20">
        <Container>
          <div className="space-y-5">
            {departments.map((department, index) => {
              const departmentCourses = courses.filter((course) => department.programmeSlugs.includes(course.slug));
              return (
                <Reveal key={department.id} delay={index * 70}>
                  <article className="group relative grid gap-6 rounded-[22px] border border-line bg-[#fcfaf3] p-7 transition-colors hover:border-ink/20 lg:grid-cols-[0.42fr_0.58fr] lg:gap-12 lg:p-9">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                        Department {String(index + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-3 font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-medium leading-snug text-ink">
                        <Link
                          href={`/departments/${department.slug}`}
                          className="after:absolute after:inset-0 after:content-['']"
                        >
                          {department.name}
                        </Link>
                      </h2>
                      <p className="mt-3 text-[12.5px] text-ink-soft">
                        Head of Department Â· {department.hod.name}
                        <span className="block text-[11.5px] text-ink-soft">{department.hod.qualification}</span>
                      </p>
                    </div>

                    <div className="flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-[13.5px] leading-relaxed text-ink-soft">{department.introduction}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {departmentCourses.map((course) => (
                            <span
                              key={course.id}
                              className="rounded-full border border-line bg-cream px-3 py-1 text-[11.5px] text-ink/80"
                            >
                              {course.shortName} Â· Intake {course.intake}
                            </span>
                          ))}
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink">
                        Explore the department
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-line/80 py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Eyebrow>Learning environment</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink">
                Laboratories, library and project work.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Computing laboratories",
                  body: "Practical batches run in departmental computer labs, with the software required by the university syllabus.",
                },
                {
                  title: "Library and e-resources",
                  body: "Reference and lending collections, journals, and access to NDLI, NPTEL and SWAYAM resources.",
                },
                {
                  title: "Projects and seminars",
                  body: "Students present project work and attend department seminars through the academic year.",
                },
                {
                  title: "Mentoring",
                  body: "Class teachers and the head of department track attendance and academic progress.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-line bg-[#fcfaf3] p-5">
                  <h3 className="font-serif text-[1.1rem] text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <SectionHeading
              eyebrow="Faculty"
              title="The teaching team"
              lead="A full directory of 36 teaching faculty, filterable by department."
            />
            <div className="mt-6">
              <Link
                href="/faculty"
                className="inline-flex items-center gap-2 rounded-full bg-deep px-5 py-3 text-[13px] font-medium text-cream hover:bg-pine"
              >
                Open the faculty directory
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
