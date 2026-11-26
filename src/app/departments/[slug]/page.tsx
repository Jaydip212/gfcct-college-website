import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Beaker, BookOpen, Users } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow, TextLink } from "@/components/ui/section";
import { departments } from "@/data/departments";
import { getCourses, getDepartmentBySlug, getFacultyByDepartment } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

interface DepartmentPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return departments.map((department) => ({ slug: department.slug }));
}

export async function generateMetadata({ params }: DepartmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const department = await getDepartmentBySlug(slug);

  if (!department) {
    return buildMetadata({
      title: "Department not found",
      description: "The department you are looking for could not be found.",
      path: `/departments/${slug}`,
    });
  }

  return buildMetadata({
    title: department.shortName,
    description: department.introduction.slice(0, 155),
    path: `/departments/${department.slug}`,
  });
}

export default async function DepartmentDetailPage({ params }: DepartmentPageProps) {
  const { slug } = await params;
  const department = await getDepartmentBySlug(slug);

  if (!department) notFound();

  const [allCourses, members] = await Promise.all([getCourses(), getFacultyByDepartment(department.slug)]);
  const departmentCourses = allCourses.filter((course) => department.programmeSlugs.includes(course.slug));

  return (
    <>
      <PageHeader
        eyebrow="Department"
        title={department.name}
        lead={department.introduction}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Departments", href: "/departments" },
          { label: department.shortName },
        ]}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/80">Head of Department</p>
            <p className="mt-1 text-[14px] text-ink">{department.hod.name}</p>
            <p className="text-[11.5px] text-ink-soft">{department.hod.qualification}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/80">Programmes</p>
            <p className="mt-1 text-[14px] text-ink">
              {departmentCourses.map((course) => course.shortName).join(" · ")}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/80">Faculty</p>
            <p className="mt-1 text-[14px] text-ink">{members.length} members</p>
          </div>
        </div>
      </PageHeader>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            <div>
              <Eyebrow>Programmes offered</Eyebrow>
              <div className="mt-5 space-y-3">
                {departmentCourses.map((course) => (
                  <Link
                    key={course.id}
                    href={`/courses/${course.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-[#fcfaf3] px-5 py-4 transition-colors hover:border-ink/25"
                  >
                    <span>
                      <span className="block font-serif text-[1.15rem] text-ink">{course.shortName}</span>
                      <span className="mt-0.5 block text-[12px] text-ink-soft">
                        {course.levelLabel} · {course.duration} · Intake {course.intake}
                      </span>
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 text-ink-soft transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>

              <div className="mt-12">
                <Eyebrow>Focus areas</Eyebrow>
                <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {department.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5 border-b border-line/70 pb-2.5 text-[13.5px] text-ink-soft">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <Eyebrow>Faculty in this department</Eyebrow>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {members.map((member) => (
                    <li key={member.id} className="rounded-xl border border-line bg-[#fcfaf3] px-4 py-3">
                      <p className="text-[13px] font-medium text-ink">
                        {member.honorific} {member.name}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-ink-soft">{member.designation}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <TextLink href="/faculty">See the full faculty directory</TextLink>
                </div>
              </div>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
                <h2 className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
                  <Beaker aria-hidden="true" className="h-3.5 w-3.5" />
                  Facilities
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {department.facilities.map((facility) => (
                    <li key={facility} className="text-[12.5px] leading-relaxed text-ink-soft">
                      {facility}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
                <h2 className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
                  <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                  Academic activity
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {department.activities.map((activity) => (
                    <li key={activity} className="text-[12.5px] leading-relaxed text-ink-soft">
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-deep p-6 text-cream">
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  <Users aria-hidden="true" className="h-3.5 w-3.5" />
                  Considering this department?
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-cream/75">
                  Talk to the admission office about eligibility, intake and the current schedule.
                </p>
                <ButtonLink href="/admissions#enquiry" variant="gold" className="mt-4 px-4 py-2 text-[12px]">
                  Send an enquiry
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
