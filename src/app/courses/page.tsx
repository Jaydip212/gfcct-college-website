import type { Metadata } from "next";
import { ArrowRight, GraduationCap, Info } from "lucide-react";
import { CourseExplorer } from "@/components/course-explorer";
import { Container } from "@/components/layout/page-shell";
import { ButtonLink, Eyebrow, SectionHeading, TextLink } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { getCourses } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Programmes",
  description:
    "Compare BCA, B.Sc. (ECS) and M.Sc. (Computer Science) at GFCCT Akluj — duration, sanctioned intake and eligibility.",
  path: "/courses",
});

interface CoursesPageProps {
  searchParams: Promise<{ q?: string; level?: string }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const [params, courses] = await Promise.all([searchParams, getCourses()]);

  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Find the programme that fits you."
        lead="Three degrees, all in computing, taught on one campus in Akluj. Search by name or filter by level — every result links to the full course page."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Programmes" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/admissions">
            How to apply
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/departments" variant="outline">
            Browse departments
          </ButtonLink>
        </div>
      </PageHeader>

      <section aria-labelledby="all-programmes" className="py-12 lg:py-16">
        <Container>
          <h2 id="all-programmes" className="sr-only">
            All programmes
          </h2>
          <CourseExplorer
            courses={courses}
            initialQuery={params.q ?? ""}
            initialLevel={params.level ?? "all"}
          />
        </Container>
      </section>

      <section aria-labelledby="compare" className="border-t border-line/80 py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="At a glance"
            title={<span id="compare">Compare the three degrees.</span>}
            lead="Sanctioned intake is the number of first-year seats approved for each programme, not the number of students enrolled."
          />

          <div className="mt-10 overflow-hidden rounded-2xl border border-line">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <caption className="sr-only">Programme comparison</caption>
                <thead>
                  <tr className="bg-[#f2ecdc] text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                    <th scope="col" className="px-5 py-4 font-semibold">Programme</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Level</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Duration</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Intake</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Eligibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/80 bg-[#fcfaf3]">
                  {courses.map((course) => (
                    <tr key={course.id}>
                      <th scope="row" className="px-5 py-5 align-top">
                        <a href={`/courses/${course.slug}`} className="font-serif text-[1.05rem] text-ink hover:text-pine">
                          {course.shortName}
                        </a>
                        <span className="mt-0.5 block text-[11.5px] font-normal text-ink-soft">{course.name}</span>
                      </th>
                      <td className="px-5 py-5 align-top text-[13px] text-ink-soft">{course.levelLabel}</td>
                      <td className="px-5 py-5 align-top text-[13px] text-ink-soft">{course.durationYears} years</td>
                      <td className="px-5 py-5 align-top font-serif text-[1.1rem] text-ink">{course.intake}</td>
                      <td className="max-w-[30ch] px-5 py-5 align-top text-[13px] leading-snug text-ink-soft">
                        {course.eligibility}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-[#fcfaf3] p-4 text-[12.5px] leading-relaxed text-ink-soft">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
            <p>
              All three programmes are affiliated to Punyashlok Ahilyadevi Holkar Solapur University.
              Admission is governed by the college admission policy and Government of Maharashtra
              reservation norms. Confirm the current year&apos;s intake with the admission office.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-line bg-[#f1e8d2] p-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-deep text-cream">
                <GraduationCap aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <Eyebrow>Next step</Eyebrow>
                <p className="mt-1.5 font-serif text-xl text-ink">Check eligibility and apply for 2026–27</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <TextLink href="/admissions#eligibility">Eligibility</TextLink>
              <ButtonLink href="/admissions#enquiry">Enquire now</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
