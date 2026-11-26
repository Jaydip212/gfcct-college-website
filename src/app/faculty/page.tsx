import type { Metadata } from "next";
import { Info } from "lucide-react";
import { FacultyDirectory } from "@/components/faculty-directory";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow } from "@/components/ui/section";
import { faculty, supportStaff } from "@/data/faculty";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Faculty directory",
  description:
    "Teaching and non-teaching faculty at GFCCT Akluj — 36 teaching members across Computer Application, Entire Computer Science and Computer Science.",
  path: "/faculty",
});

export default function FacultyPage() {
  return (
    <>
      <PageHeader
        eyebrow="People"
        title="The faculty behind the programmes."
        lead="Thirty-six teaching faculty across three departments, supported by the college office and laboratory staff. Search by name or filter by department."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Faculty" }]}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <FacultyDirectory members={faculty} />

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-[#f2ecdc] p-4 text-[12px] leading-relaxed text-ink-soft">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
            <p>
              Names, honorifics and departments are published on the college&apos;s teaching faculty page.
              Academic ranks, qualifications and photographs are not published there, so this demo shows
              only what is verifiable. Designations should be confirmed by the office before launch.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="support-staff" className="border-t border-line/80 py-16">
        <Container>
          <Eyebrow>Administration</Eyebrow>
          <h2
            id="support-staff"
            className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink"
          >
            Office and laboratory staff
          </h2>

          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Non-teaching staff</caption>
              <thead>
                <tr className="bg-[#f2ecdc] text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                  <th scope="col" className="px-5 py-3.5 font-semibold">Name</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Designation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/80 bg-[#fcfaf3]">
                {supportStaff.map((member) => (
                  <tr key={member.name}>
                    <th scope="row" className="px-5 py-3 text-[13px] font-normal text-ink">
                      {member.name}
                    </th>
                    <td className="px-5 py-3 text-[13px] text-ink-soft">{member.designation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>
    </>
  );
}
