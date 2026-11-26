import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow, Rule, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import {
  history,
  institutionalValues,
  mission,
  missionPoints,
  principalMessage,
  trustMessage,
  vision,
  visionBody,
} from "@/data/about";
import { campusLibrary, site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About the college",
  description:
    "The story, vision, mission and leadership of Greenfingers College of Computer and Technology, Akluj â€” founded in 2007 by Shri Shivparvati Sarvajanik Vikas Trust.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About GFCCT"
        title="A rural campus with a computing purpose."
        lead="Greenfingers College of Computer and Technology sits inside Shivratna Knowledge City at Yashwantnagar, Akluj. Since 2007 it has done one thing: teach computing to students from this region."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#principal">Principal&apos;s message</ButtonLink>
          <ButtonLink href="#vision-mission" variant="outline">
            Vision &amp; mission
          </ButtonLink>
        </div>
      </PageHeader>

      <section aria-labelledby="story" className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2
                id="story"
                className="mt-4 max-w-[20ch] font-serif text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.07] tracking-[-0.02em] text-ink"
              >
                From a taluka village to a computer campus.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ink-soft">
                {history.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-line bg-[#fcfaf3] p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
                  Institutional facts
                </p>
                <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">Established</dt>
                    <dd className="mt-0.5 text-[13px] text-ink">{site.establishedLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">Trust</dt>
                    <dd className="mt-0.5 text-[13px] text-ink">{site.trustName}</dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">Affiliation</dt>
                    <dd className="mt-0.5 text-[13px] text-ink">{site.affiliation}</dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">Approval &amp; code</dt>
                    <dd className="mt-0.5 text-[13px] text-ink">
                      {site.approval} Â· DTE {site.dteCode}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <Reveal className="lg:pt-4">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                  <Image
                    src={campusLibrary.src}
                    alt={campusLibrary.alt}
                    fill
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                  {campusLibrary.caption}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="vision-mission" aria-labelledby="vision-heading" className="scroll-mt-28 border-y border-line bg-[#f2ecdc] py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>Vision</Eyebrow>
              <h2 id="vision-heading" className="mt-4 font-serif text-[clamp(1.8rem,3.2vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
                {vision}
              </h2>
              <p className="mt-5 max-w-[48ch] text-[14.5px] leading-relaxed text-ink-soft">{visionBody}</p>
            </Reveal>

            <Reveal delay={80}>
              <Eyebrow>Mission</Eyebrow>
              <p className="mt-4 font-serif text-[clamp(1.35rem,2.2vw,1.75rem)] font-medium leading-[1.4] tracking-[-0.01em] text-ink">
                {mission}
              </p>
            </Reveal>
          </div>

          <Rule className="my-10 lg:my-12" />

          <div>
            <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
              What that means in practice
            </h3>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {missionPoints.map((point, index) => (
                <div key={point.title}>
                  <dt className="flex items-baseline gap-2.5 text-[14px] font-medium text-ink">
                    <span className="font-serif text-[12px] text-ink-soft/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {point.title}
                  </dt>
                  <dd className="mt-1.5 pl-7 text-[13px] leading-relaxed text-ink-soft">{point.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section aria-labelledby="values" className="py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Eyebrow>Institutional values</Eyebrow>
              <h2 id="values" className="mt-4 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink">
                What the college holds itself to.
              </h2>
            </div>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {institutionalValues.map((value) => (
                <li key={value} className="flex items-start gap-3 border-b border-line py-3 text-[14px] text-ink-soft">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="principal" aria-labelledby="principal-heading" className="scroll-mt-28 border-t border-line/80 py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-cream-2">
                <Image
                  src={principalMessage.portrait.src}
                  alt={principalMessage.portrait.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-5">
                <p className="font-serif text-[1.25rem] text-ink">{principalMessage.name}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-ink-soft">
                  {principalMessage.role}
                </p>
              </div>
            </Reveal>

            <div>
              <Eyebrow>Principal&apos;s message</Eyebrow>
              <h2
                id="principal-heading"
                className="mt-4 max-w-[24ch] font-serif text-[clamp(1.9rem,3.3vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink"
              >
                â€œEducation prepares a pupil for life.â€
              </h2>

              <Quote aria-hidden="true" className="mt-6 h-7 w-7 text-gold" />

              <div className="mt-4 space-y-4 text-[14.5px] leading-[1.8] text-ink-soft">
                {principalMessage.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={principalMessage.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink hover:text-pine"
                >
                  Read the full message on gfcct.in
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
                <span className="text-[11px] text-ink-soft">Condensed for this design concept.</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="trust" aria-label="College Development Committee message" className="scroll-mt-28 border-t border-line/80 py-16">
        <Container>
          <div className="rounded-[24px] bg-deep p-8 text-cream sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
              <div>
                <Eyebrow className="text-gold">College Development Committee</Eyebrow>
                <p className="mt-4 font-serif text-[1.35rem] leading-snug">{trustMessage.name}</p>
                <p className="mt-1 text-[11.5px] uppercase tracking-[0.14em] text-cream/70">
                  {trustMessage.role}
                </p>
              </div>
              <div>
                <blockquote className="text-[15px] leading-relaxed text-cream/80">
                  â€œ{trustMessage.body}â€
                </blockquote>
                <a
                  href={trustMessage.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-gold hover:text-gold-soft"
                >
                  Original message
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
