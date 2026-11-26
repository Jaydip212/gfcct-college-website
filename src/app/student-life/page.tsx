import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { campusLifeHighlights, campusActivities } from "@/data/student-life";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Student life",
  description:
    "NSS, sports, cultural programmes, library and clubs at GFCCT Akluj — co-curricular life on the Shivratna Knowledge City campus.",
  path: "/student-life",
});

export default function StudentLifePage() {
  return (
    <>
      <PageHeader
        eyebrow="Campus life"
        title="College is more than the timetable."
        lead="NSS camps, sport, cultural programmes and a working library — the activities that turn a campus into a community."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Campus life" }]}
      />

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {campusActivities.map((activity, index) => (
              <Reveal key={activity.title} delay={index * 70} as="article" className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[22px] bg-cream-2">
                  <div className="relative aspect-[16/10]">
                    {activity.image ? (
                      <Image
                        src={activity.image.src}
                        alt={activity.image.alt}
                        fill
                        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : null}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-deep/75 via-deep/10 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-gold">
                        {activity.tag}
                      </p>
                      <h2 className="mt-1.5 font-serif text-[1.4rem] leading-snug text-cream">
                        {activity.title}
                      </h2>
                      <p className="mt-1.5 max-w-[42ch] text-[12.5px] leading-relaxed text-cream/75">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                  <a
                    href={activity.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 border-t border-line px-6 py-4 text-[12px] text-ink transition-colors hover:bg-[#f2ecdc]"
                  >
                    <span>Official page</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="more-life" className="border-t border-line/80 py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Also on campus"
            title={<span id="more-life">Clubs, guidance and support</span>}
            lead="Activity published by the college across its student-support pages."
          />

          <ul className="mt-10 grid gap-x-10 gap-y-0 border-t border-line sm:grid-cols-2">
            {campusLifeHighlights.map((item) => (
              <li key={item.title} className="border-b border-line">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-5 transition-colors hover:text-pine"
                >
                  <span>
                    <span className="block font-serif text-[1.15rem] text-ink group-hover:text-pine">
                      {item.title}
                    </span>
                    <span className="mt-1 block max-w-[46ch] text-[12.5px] leading-relaxed text-ink-soft">
                      {item.description}
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-ink-soft" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid gap-8 rounded-[24px] border border-line bg-[#f2ecdc] p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <Eyebrow>Student support</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink">
                Grievance, anti-ragging and counselling channels.
              </h2>
              <p className="mt-3 max-w-[46ch] text-[13.5px] leading-relaxed text-ink-soft">
                The college operates a grievance redressal cell, an anti-ragging cell and an internal
                complaints committee. Contact details are published with each cell.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Grievance Redressal Cell", href: "https://gfcct.in/grc/" },
                { label: "Anti-ragging information", href: "https://gfcct.in/" },
                { label: "Code of conduct for students", href: "https://gfcct.in/code-of-conduct-for-students/" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-cream px-5 py-3 text-[12.5px] text-ink hover:border-ink/25"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-ink-soft" />
                </a>
              ))}
              <Link href="/naac-iqac#committees" className="mt-1 text-[12px] text-ink-soft underline underline-offset-4">
                About the quality and statutory committees
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
