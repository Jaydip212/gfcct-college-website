import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, GraduationCap, Users } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow, TextLink } from "@/components/ui/section";
import { campusHero, site } from "@/data/site";
import { getCourseBySlug, getCourses } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return buildMetadata({
      title: "Programme not found",
      description: "The programme you are looking for could not be found.",
      path: `/courses/${slug}`,
    });
  }

  return buildMetadata({
    title: course.shortName,
    description: `${course.name} at GFCCT Akluj — ${course.duration}, sanctioned intake ${course.intake}. Eligibility: ${course.eligibility}.`,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) notFound();

  const related = (await getCourses()).filter((item) => item.slug !== course.slug);

  return (
    <>
      <PageHeader
        eyebrow={course.levelLabel}
        title={
          <>
            {course.shortName} <span className="text-ink-soft/70">—</span>{" "}
            <span className="text-[0.62em] font-normal leading-tight text-ink-soft">{course.name}</span>
          </>
        }
        lead={course.overview}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/courses" },
          { label: course.shortName },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/admissions#enquiry">
            Enquire about this programme
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/admissions#documents" variant="outline">
            Documents checklist
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <div>
              <Eyebrow>What you study</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(1.7rem,2.8vw,2.3rem)] font-medium leading-tight tracking-[-0.015em] text-ink">
                Learning areas across the programme
              </h2>

              <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {course.learningAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 border-b border-line/70 pb-3 text-[14px] text-ink-soft">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-pine/70" />
                    {area}
                  </li>
                ))}
              </ul>

              <div className="mt-12">
                <Eyebrow>After the degree</Eyebrow>
                <h2 className="mt-4 font-serif text-[clamp(1.7rem,2.8vw,2.3rem)] font-medium leading-tight tracking-[-0.015em] text-ink">
                  Where graduates go
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {course.careerPaths.map((path) => (
                    <li
                      key={path}
                      className="rounded-full border border-line bg-[#fcfaf3] px-4 py-2 text-[12.5px] text-ink/80"
                    >
                      {path}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[12.5px] leading-relaxed text-ink-soft">
                  Career paths describe typical destinations for graduates of this programme; they are not
                  a placement guarantee. See{" "}
                  <Link href="/placements" className="link-quiet">
                    placement records
                  </Link>{" "}
                  for the lists published by the college.
                </p>
              </div>

              <div className="mt-12 overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/7]">
                  <Image
                    src={campusHero.src}
                    alt={campusHero.alt}
                    fill
                    sizes="(min-width: 1024px) 720px, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                  {campusHero.caption}
                </p>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
                <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
                  Programme facts
                </h2>

                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft/80">Level</dt>
                    <dd className="mt-1 flex items-center gap-1.5 text-[14px] text-ink">
                      <GraduationCap aria-hidden="true" className="h-4 w-4 text-pine/70" />
                      {course.levelLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft/80">Duration</dt>
                    <dd className="mt-1 flex items-center gap-1.5 text-[14px] text-ink">
                      <Clock aria-hidden="true" className="h-4 w-4 text-pine/70" />
                      {course.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft/80">Sanctioned intake</dt>
                    <dd className="mt-1 flex items-center gap-1.5 text-[14px] text-ink">
                      <Users aria-hidden="true" className="h-4 w-4 text-pine/70" />
                      {course.intake} first-year seats
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft/80">Eligibility</dt>
                    <dd className="mt-1 text-[13.5px] leading-snug text-ink">{course.eligibility}</dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft/80">Department</dt>
                    <dd className="mt-1">
                      <Link
                        href={`/departments/${course.departmentSlug}`}
                        className="text-[13.5px] text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                      >
                        {course.departmentName}
                      </Link>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft/80">Affiliation</dt>
                    <dd className="mt-1 text-[13px] leading-snug text-ink-soft">{course.affiliation}</dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-[11.5px] leading-relaxed text-ink-soft">
                    Fees, reservations and the official admission policy are published by the college.
                  </p>
                  <TextLink
                    href="https://gfcct.in/admission-policy/"
                    external
                    className="mt-2 text-[12px]"
                  >
                    Open the official policy
                  </TextLink>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-deep p-6 text-cream">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Admission office
                </p>
                <p className="mt-2 font-serif text-lg leading-snug">Questions about {course.shortName}?</p>
                <a href={site.phoneHref} className="mt-3 block text-[13px] text-cream/80 hover:text-cream">
                  {site.phone}
                </a>
                <a href={site.emailHref} className="mt-1 block text-[13px] text-cream/80 hover:text-cream">
                  {site.email}
                </a>
                <Link
                  href="/admissions#enquiry"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-[12px] font-medium text-ink"
                >
                  Send an enquiry
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section aria-labelledby="other-programmes" className="border-t border-line/80 py-14">
        <Container>
          <h2 id="other-programmes" className="font-serif text-2xl text-ink">
            Other programmes
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/courses/${item.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-[#fcfaf3] px-5 py-4 transition-colors hover:border-ink/25"
                >
                  <span>
                    <span className="block font-serif text-[1.1rem] text-ink">{item.shortName}</span>
                    <span className="mt-0.5 block text-[11.5px] text-ink-soft">{item.levelLabel}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
