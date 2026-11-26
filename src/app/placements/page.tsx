import type { Metadata } from "next";
import { ArrowUpRight, BriefcaseBusiness, FileText, Users } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { placementCommittee, placementRecords, placementSupport } from "@/data/admissions";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Placements",
  description:
    "Placement records, placement committee and student support at GFCCT Akluj. Year-wise lists published by the college.",
  path: "/placements",
});

export default function PlacementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Outcomes"
        title="Placement support, recorded year by year."
        lead="The college publishes a list of placed students for each academic year. We link to those lists rather than quoting summary statistics that have not been verified."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Placements" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#records">
            Placement records
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="#committee" variant="outline">
            Placement committee
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="Preparation before recruitment."
            lead="Placement activity at GFCCT is coordinated by a faculty committee, with preparation running through the final year."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {placementSupport.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} as="article" className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-[#fcfaf3] p-6">
                  <span className="font-serif text-[1.6rem] leading-none text-ink/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-serif text-[1.15rem] leading-snug text-ink">{item.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="records" aria-labelledby="records-heading" className="scroll-mt-28 border-y border-line bg-[#f2ecdc] py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Eyebrow>Records</Eyebrow>
              <h2
                id="records-heading"
                className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink"
              >
                Published placement lists
              </h2>
              <p className="mt-4 max-w-[38ch] text-[13.5px] leading-relaxed text-ink-soft">
                Each link opens the PDF or page published by the college for that academic year. No
                percentages or salary figures are shown here because the college does not publish them.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-2 text-[11.5px] text-ink-soft">
                <FileText aria-hidden="true" className="h-3.5 w-3.5 text-pine" />
                Source: gfcct.in/placements
              </p>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              {placementRecords.map((record) => (
                <li key={record.year}>
                  <a
                    href={record.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-pine"
                  >
                    <span className="font-serif text-[1.4rem] text-ink group-hover:text-pine">{record.year}</span>
                    <span className="flex items-center gap-2 text-[12px] text-ink-soft group-hover:text-pine">
                      {record.label}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="committee" aria-labelledby="committee-heading" className="scroll-mt-28 py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Committee"
            title={<span id="committee-heading">Placement committee</span>}
            lead="Faculty members responsible for coordinating recruitment and student preparation."
          />

          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <caption className="sr-only">Placement committee members</caption>
                <thead>
                  <tr className="bg-[#f2ecdc] text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                    <th scope="col" className="px-5 py-3.5 font-semibold">Name</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/80 bg-[#fcfaf3]">
                  {placementCommittee.map((member) => (
                    <tr key={`${member.name}-${member.role}`}>
                      <th scope="row" className="px-5 py-3 text-[13px] font-normal text-ink">
                        {member.name}
                      </th>
                      <td className="px-5 py-3 text-[13px] text-ink-soft">{member.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/admissions#enquiry">
              <Users aria-hidden="true" className="h-4 w-4" />
              Talk to admissions
            </ButtonLink>
            <ButtonLink href="/courses" variant="outline">
              <BriefcaseBusiness aria-hidden="true" className="h-4 w-4" />
              Explore programmes
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
