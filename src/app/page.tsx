import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, GraduationCap, MapPin, Users } from "lucide-react";
import { CourseFinder } from "@/components/course-finder";
import { CourseCard } from "@/components/cards/course-card";
import { NewsCard } from "@/components/cards/news-card";
import { Container } from "@/components/layout/page-shell";
import { ButtonLink, Eyebrow, SectionHeading, TextLink } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { stats, campusHero, campusExterior, site } from "@/data/site";
import { whyGfcct } from "@/data/about";
import { campusActivities } from "@/data/student-life";
import { getCourses, getNews, getNotices, getPlacementRecords } from "@/lib/content";

export default async function HomePage() {
  const [courses, news, notices, placements] = await Promise.all([
    getCourses(),
    getNews(),
    getNotices(),
    getPlacementRecords(),
  ]);

  const latestNews = news.slice(0, 2);
  const homeNotices = notices.slice(0, 5);

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section aria-labelledby="hero-heading" className="relative">
        <Container className="pb-16 pt-10 lg:pb-24 lg:pt-14">
          <div className="grid items-start gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
            <div className="relative z-10 max-w-[38rem] lg:pt-4">
              <Eyebrow>Akluj, Maharashtra Â· Since 2007</Eyebrow>

              <h1
                id="hero-heading"
                className="mt-6 max-w-[34rem] font-serif text-[clamp(2.5rem,5vw,4.1rem)] font-medium leading-[1.03] tracking-[-0.025em] text-ink"
              >
                A place where rural curiosity meets{" "}
                <span className="marker-hl">global technology.</span>
              </h1>

              <p className="mt-7 max-w-[47ch] text-[16.5px] leading-relaxed text-ink-soft">
                Greenfingers College of Computer and Technology prepares students from Akluj and the
                surrounding villages for careers in software, data and computer science â€” teaching that is
                built around the lab, not only the lecture.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/courses">
                  Explore programmes
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/admissions" variant="outline">
                  Admissions 2026â€“27
                </ButtonLink>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                <li>NAAC B Grade</li>
                <li>AICTE approved</li>
                <li>DTE 16227</li>
                <li>Solapur University</li>
              </ul>
            </div>

            <div className="relative lg:pt-2">
              <div className="relative ml-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[26px] bg-cream-2">
                <Image
                  src={campusHero.src}
                  alt={campusHero.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-deep/55 via-deep/5 to-transparent"
                />
                <p className="absolute right-5 top-5 rounded-full bg-deep/40 px-3 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.16em] text-cream/90 backdrop-blur-sm">
                  {campusHero.caption}
                </p>
              </div>

              <CourseFinder className="mt-6 lg:absolute lg:bottom-5 lg:left-4 lg:mt-0 lg:w-[330px] xl:-left-12 xl:w-[350px]" />
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Stat band ---------------- */}
      <section aria-label="College at a glance" className="border-y border-line bg-[#f2ecdc]">
        <Container className="px-0 sm:px-0 lg:px-0">
          <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#f2ecdc] px-5 py-7 sm:px-8">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-[2rem] leading-none tracking-[-0.01em] text-ink">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-[10.5px] font-medium uppercase tracking-[0.15em] text-ink-soft">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------------- Introduction ---------------- */}
      <section aria-labelledby="intro-heading" className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
            <div>
              <Reveal>
                <Eyebrow>About the college</Eyebrow>
                <h2
                  id="intro-heading"
                  className="mt-5 max-w-[16ch] font-serif text-[clamp(2rem,3.5vw,2.95rem)] font-medium leading-[1.06] tracking-[-0.02em] text-ink"
                >
                  Built in Akluj, for the students of this region.
                </h2>
              </Reveal>

              <Reveal delay={100} className="mt-10">
                <figure className="max-w-[360px]">
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[20px]">
                    <Image
                      src={campusExterior.src}
                      alt={campusExterior.alt}
                      fill
                      sizes="(min-width: 1024px) 360px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-gold-deep" />
                    {campusExterior.caption}
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <Reveal delay={80} className="lg:pt-2">
              <p className="text-[16.5px] leading-[1.75] text-ink-soft">
                GFCCT was founded on 2 July 2007 by {site.trustName}, within the Shivratna Knowledge City
                campus at Yashwantnagar. What began as a small initiative now runs three computer
                programmes across three departments, from the first year of undergraduate study to
                postgraduate specialisation.
              </p>
              <p className="mt-5 text-[16.5px] leading-[1.75] text-ink-soft">
                The college is affiliated to {site.affiliation}, approved by AICTE and accredited by NAAC
                with a B grade. Its students come mostly from Akluj, Malshiras and the villages around â€”
                many of them the first in their family to attend college.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <TextLink href="/about">Read the college story</TextLink>
                <TextLink href="/faculty">Meet the faculty</TextLink>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-6">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">Affiliation</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink">Solapur University</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">Approval</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink">AICTE Â· DTE 16227</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">Accreditation</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink">NAAC B Grade</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">Certification</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink">ISO 21001:2018</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------------- Programmes ---------------- */}
      <section aria-labelledby="programmes-heading" className="border-t border-line/80 py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Academics"
            title={
              <span id="programmes-heading">
                Three programmes. One focus: <span className="marker-hl">computing.</span>
              </span>
            }
            lead="Undergraduate and postgraduate degrees taught on one campus, with sanctioned intake published for each programme."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <Reveal key={course.id} delay={index * 80} as="div" className="h-full">
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <TextLink href="/courses">Compare all programmes</TextLink>
            <TextLink href="/academics">Academic structure</TextLink>
            <TextLink href="/departments">Departments</TextLink>
          </div>
        </Container>
      </section>

      {/* ---------------- Why GFCCT ---------------- */}
      <section aria-labelledby="why-heading" className="border-t border-line/80 py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <Eyebrow>Why GFCCT</Eyebrow>
              <h2
                id="why-heading"
                className="mt-5 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.07] tracking-[-0.02em] text-ink"
              >
                Small campus. Focused teaching. Real labs.
              </h2>
              <p className="mt-5 max-w-[38ch] text-[15.5px] leading-relaxed text-ink-soft">
                A computer college in a rural taluka has to be practical. Everything here is organised
                around getting a student from a classroom in Akluj to a working role in the industry.
              </p>

              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-line bg-[#fcfaf3] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/25 text-ink">
                  <Users aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <p className="text-[13px] leading-snug text-ink-soft">
                  <span className="font-medium text-ink">36 teaching faculty</span> across three
                  departments, listed publicly with department and profile links.
                </p>
              </div>
            </Reveal>

            <div>
              <dl className="border-t border-line">
                {whyGfcct.map((item, index) => (
                  <Reveal
                    key={item.title}
                    delay={index * 60}
                    className="group grid gap-3 border-b border-line py-6 sm:grid-cols-[auto_1fr] sm:gap-8"
                  >
                    <dt className="font-serif text-[15px] text-ink-soft/70">
                      {String(index + 1).padStart(2, "0")}
                    </dt>
                    <dd>
                      <h3 className="font-serif text-[1.25rem] font-medium leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-[52ch] text-[14px] leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Campus life ---------------- */}
      <section aria-labelledby="campus-heading" className="border-t border-line/80 py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Campus life"
            title={<span id="campus-heading">Beyond the timetable.</span>}
            lead="NSS camps, sport, cultural programmes and a library that stays open to the campus â€” the part of college that students remember."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {campusActivities.map((activity, index) => (
              <Reveal key={activity.title} delay={index * 70} as="article" className="h-full">
                <Link href={activity.href} className="group block h-full" target="_blank" rel="noopener noreferrer">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream-2 sm:aspect-[3/4]">
                    {activity.image ? (
                      <Image
                        src={activity.image.src}
                        alt={activity.image.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : null}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-deep/70 via-deep/10 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-gold">
                        {activity.tag}
                      </p>
                      <h3 className="mt-1.5 font-serif text-[1.2rem] leading-snug text-cream">
                        {activity.title}
                      </h3>
                      <span className="mt-2 inline-flex items-center gap-1 text-[11.5px] text-cream/80">
                        Explore
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-9">
            <TextLink href="/student-life">See all student life and activities</TextLink>
          </div>
        </Container>
      </section>

      {/* ---------------- Placements ---------------- */}
      <section aria-labelledby="placements-heading" className="py-6 lg:py-8">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-deep px-6 py-12 text-cream sm:px-10 lg:px-14 lg:py-16">
            <div aria-hidden="true" className="dot-field absolute inset-0 opacity-[0.18]" />
            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div>
                <Eyebrow className="text-gold">Placements</Eyebrow>
                <h2
                  id="placements-heading"
                  className="mt-5 max-w-[18ch] font-serif text-[clamp(1.95rem,3.4vw,2.8rem)] font-medium leading-[1.08] tracking-[-0.02em]"
                >
                  From the Akluj campus to the IT industry.
                </h2>
                <p className="mt-5 max-w-[44ch] text-[14.5px] leading-relaxed text-cream/70">
                  The placement committee publishes a year-wise list of placed students. We link to those
                  records rather than quoting summary percentages that the college has not verified.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/placements" variant="gold">
                    Placement records
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink href="/placements#committee" variant="outline" className="border-cream/30 text-cream hover:border-cream hover:bg-cream hover:text-ink">
                    Placement committee
                  </ButtonLink>
                </div>
              </div>

              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream/65">
                  Published placement lists
                </p>
                <ul className="mt-4 border-t border-cream/15">
                  {placements.map((record) => (
                    <li key={record.year} className="border-b border-cream/15">
                      <a
                        href={record.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-gold"
                      >
                        <span className="font-serif text-[1.15rem]">{record.year}</span>
                        <span className="flex items-center gap-2 text-[11.5px] text-cream/70 group-hover:text-gold">
                          {record.label}
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- News & notices ---------------- */}
      <section aria-labelledby="news-heading" className="py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="News & notices"
            title={<span id="news-heading">What is happening on campus.</span>}
            lead="Dated updates from the college archive, with notices from the admission, examination and placement desks."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
            <div className="grid gap-5 sm:grid-cols-2">
              {latestNews.map((item, index) => (
                <Reveal key={item.slug} delay={index * 80} as="div" className="h-full">
                  <NewsCard item={item} />
                </Reveal>
              ))}
            </div>

            <aside aria-label="Important notices" className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
                  Important notices
                </h3>
                <BookOpen aria-hidden="true" className="h-4 w-4 text-ink-soft" strokeWidth={1.6} />
              </div>

              <ul className="mt-4 divide-y divide-line/80">
                {homeNotices.map((notice) => (
                  <li key={notice.id} className="py-3">
                    <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                      {notice.category}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-ink">
                      {notice.href ? (
                        <a
                          href={notice.href}
                          target={notice.external ? "_blank" : undefined}
                          rel={notice.external ? "noopener noreferrer" : undefined}
                          className="link-quiet"
                        >
                          {notice.title}
                        </a>
                      ) : (
                        notice.title
                      )}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <TextLink href="/news">All news & notices</TextLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ---------------- Admissions CTA ---------------- */}
      <section aria-labelledby="cta-heading" className="pb-20 lg:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-[#f1e8d2] px-7 py-12 sm:px-10 lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-gold/50"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 right-10 h-64 w-64 rounded-full border border-gold/40"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <Eyebrow>Admissions 2026â€“27</Eyebrow>
                <h2
                  id="cta-heading"
                  className="mt-5 max-w-[20ch] font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.06] tracking-[-0.02em] text-ink"
                >
                  Three hundred seats. One application window.
                </h2>
                <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-ink-soft">
                  Admissions are open for BCA, B.Sc. (ECS) and M.Sc. (Computer Science). Talk to the
                  admission office, or send an enquiry and the college will follow up.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:items-end">
                <ButtonLink href="/admissions" className="w-full justify-center sm:w-auto">
                  Admission process
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/admissions#enquiry" variant="outline" className="w-full justify-center sm:w-auto">
                  <GraduationCap aria-hidden="true" className="h-4 w-4" />
                  Enquire about a programme
                </ButtonLink>
                <a
                  href={site.phoneHref}
                  className="mt-1 text-center text-[13px] text-ink-soft hover:text-ink lg:text-right"
                >
                  Admission office Â· {site.phone}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
