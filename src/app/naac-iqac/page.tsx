import type { Metadata } from "next";
import { ArrowUpRight, BadgeCheck, Info } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { accreditationFacts, iqacMembers, naacDocuments, qualityCommittees } from "@/data/iqac";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "NAAC & IQAC",
  description:
    "Accreditation status, IQAC composition and quality assurance documents for Greenfingers College of Computer and Technology, Akluj.",
  path: "/naac-iqac",
});

export default function NaacIqacPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quality assurance"
        title="Accreditation, IQAC and institutional documents."
        lead="GFCCT is accredited by NAAC with a B grade and certified to ISO 21001:2018. The Internal Quality Assurance Cell monitors academic and administrative quality across the campus."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "NAAC & IQAC" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#iqac">IQAC composition</ButtonLink>
          <ButtonLink href="#documents" variant="outline">
            Quality documents
          </ButtonLink>
        </div>
      </PageHeader>

      <section aria-labelledby="accreditation" className="py-16 lg:py-20">
        <Container>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold/25 px-4 py-2 text-[11.5px] font-medium text-ink">
              <BadgeCheck aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              NAAC Accredited — B Grade
            </span>
            <span className="rounded-full border border-line px-4 py-2 text-[11.5px] text-ink-soft">
              ISO 21001:2018 Certified
            </span>
            <span className="rounded-full border border-line px-4 py-2 text-[11.5px] text-ink-soft">
              AICTE approved
            </span>
          </div>

          <h2 id="accreditation" className="mt-8 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink">
            Institutional status at a glance
          </h2>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {accreditationFacts.map((fact) => (
              <div key={fact.label} className="bg-[#fcfaf3] p-6">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft/80">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-[14px] leading-snug text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-line bg-[#f2ecdc] p-4 text-[12px] leading-relaxed text-ink-soft">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
            <p>
              Status is reproduced from the college website for this redesign concept. Confirm the current
              accreditation cycle and grades with the IQAC before publishing.
            </p>
          </div>
        </Container>
      </section>

      <section id="iqac" aria-labelledby="iqac-heading" className="scroll-mt-28 border-y border-line bg-[#f2ecdc] py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="IQAC"
            title={<span id="iqac-heading">Internal Quality Assurance Cell</span>}
            lead="The IQAC plans and monitors quality initiatives, and prepares the institutional documentation required for accreditation."
          />

          <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-cream">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">IQAC members</caption>
                <thead>
                  <tr className="bg-[#eae1cd] text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                    <th scope="col" className="px-5 py-3.5 font-semibold">Name</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Designation</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/80">
                  {iqacMembers.map((member) => (
                    <tr key={member.name}>
                      <th scope="row" className="px-5 py-3 text-[13px] font-normal text-ink">
                        {member.name}
                      </th>
                      <td className="px-5 py-3 text-[12.5px] text-ink-soft">{member.designation}</td>
                      <td className="px-5 py-3 text-[12.5px] text-ink-soft">{member.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-3 text-[11.5px] text-ink-soft">
            Composition as published on the college IQAC page. Membership is updated by the college each
            academic year.
          </p>
        </Container>
      </section>

      <section id="documents" aria-labelledby="documents-heading" className="scroll-mt-28 py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <Eyebrow>Documents</Eyebrow>
              <h2
                id="documents-heading"
                className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink"
              >
                Criteria and quality reports
              </h2>
              <p className="mt-4 max-w-[36ch] text-[13.5px] leading-relaxed text-ink-soft">
                Each link opens the published page on the college website. Documents are not copied into
                this demo repository.
              </p>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              {naacDocuments.map((document) => (
                <li key={document.title}>
                  <a
                    href={document.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5 text-[13px] text-ink transition-colors hover:text-pine"
                  >
                    {document.title}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="committees" aria-labelledby="committees-heading" className="scroll-mt-28 border-t border-line/80 py-16">
        <Container>
          <SectionHeading
            eyebrow="Statutory cells"
            title={<span id="committees-heading">Quality and statutory committees</span>}
            lead="Cells that handle grievances, complaints and institutional compliance."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {qualityCommittees.map((committee, index) => (
              <Reveal key={committee.title} delay={index * 60} className="h-full">
                <a
                  href={committee.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-line bg-[#fcfaf3] p-6 transition-colors hover:border-ink/25"
                >
                  <h3 className="font-serif text-[1.2rem] text-ink">{committee.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{committee.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11.5px] text-pine">
                    Official page
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
