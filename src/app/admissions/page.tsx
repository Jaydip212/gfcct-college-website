import type { Metadata } from "next";
import { ArrowRight, CalendarDays, CheckCircle2, FileText, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow, SectionHeading, TextLink } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { admissionDocuments, admissionHighlights, admissionSteps } from "@/data/admissions";
import { site } from "@/data/site";
import { getCourses } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Admissions",
  description:
    "Admission process, eligibility, documents and enquiry form for BCA, B.Sc. (ECS) and M.Sc. (Computer Science) at GFCCT Akluj, academic year 2026â€“27.",
  path: "/admissions",
});

const reservations = [
  { category: "Scheduled Caste (SC)", percent: "13%" },
  { category: "Scheduled Tribe (ST)", percent: "7%" },
  { category: "VJ / DT (A)", percent: "3%" },
  { category: "NT-1 (B)", percent: "2.5%" },
  { category: "NT-2 (C)", percent: "3.5%" },
  { category: "NT-3 (D)", percent: "2%" },
  { category: "OBC", percent: "19%" },
  { category: "EWS", percent: "10%" },
  { category: "SBC", percent: "2%" },
];

export default async function AdmissionsPage() {
  const courses = await getCourses();

  return (
    <>
      <PageHeader
        eyebrow="Admissions 2026â€“27"
        title="Admissions are open."
        lead="Applications are invited for BCA, B.Sc. (ECS) and M.Sc. (Computer Science). The process runs through university registration, the college admission form and document verification."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Admissions" }]}
      >
        <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
          {admissionHighlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-[13px] text-ink-soft">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-pine/70" />
              {highlight}
            </li>
          ))}
        </ul>
      </PageHeader>

      <section id="process" aria-labelledby="process-heading" className="scroll-mt-28 py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title={<span id="process-heading">Four steps to a seat</span>}
            lead="Complete the steps in order. Keep your university registration number handy â€” the college office will ask for it at verification."
          />

          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 70} as="li" className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-[#fcfaf3] p-6">
                  <span className="font-serif text-[2rem] leading-none text-gold-deep/70">
                    {String(step.step).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-serif text-[1.15rem] leading-snug text-ink">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section id="eligibility" aria-labelledby="eligibility-heading" className="scroll-mt-28 border-y border-line bg-[#f2ecdc] py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Eligibility"
            title={<span id="eligibility-heading">Who can apply</span>}
            lead="Eligibility for each programme is set by the university and the state admission policy."
          />

          <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-cream">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">Eligibility by programme</caption>
                <thead>
                  <tr className="bg-[#eae1cd] text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                    <th scope="col" className="px-5 py-4 font-semibold">Programme</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Level</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Eligibility</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Intake</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/80">
                  {courses.map((course) => (
                    <tr key={course.id}>
                      <th scope="row" className="px-5 py-4 align-top font-serif text-[1.05rem] font-normal text-ink">
                        {course.shortName}
                      </th>
                      <td className="px-5 py-4 align-top text-[13px] text-ink-soft">{course.levelLabel}</td>
                      <td className="max-w-[38ch] px-5 py-4 align-top text-[13px] leading-snug text-ink-soft">
                        {course.eligibility}
                      </td>
                      <td className="px-5 py-4 align-top font-serif text-[1.1rem] text-ink">{course.intake}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <details className="group mt-4 rounded-2xl border border-line bg-cream p-5">
            <summary className="cursor-pointer list-none text-[12.5px] font-medium text-ink">
              Reservation policy at a glance
              <span className="ml-2 text-[11px] font-normal text-ink-soft">(Government of Maharashtra norms)</span>
            </summary>
            <dl className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
              {reservations.map((row) => (
                <div key={row.category} className="flex items-baseline justify-between gap-3 border-b border-line/70 pb-1.5">
                  <dt className="text-[12.5px] text-ink-soft">{row.category}</dt>
                  <dd className="text-[12.5px] font-medium text-ink">{row.percent}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[11.5px] leading-relaxed text-ink-soft">
              Percentages as published in the college admission policy. Internal reservations for
              persons with disabilities and defence personnel apply as per the policy.
            </p>
          </details>
        </Container>
      </section>

      <section aria-labelledby="dates" className="py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>Important dates</Eyebrow>
              <h2 id="dates" className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink">
                The 2026â€“27 window is open.
              </h2>
              <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-ink-soft">
                Registration and admission dates are notified by the university and the college each
                cycle. This concept site does not display dates it cannot verify â€” open the official
                admission page for the current schedule.
              </p>

              <div className="mt-6 space-y-2.5">
                <a
                  href="https://gfcct.in/admission-2026-27/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-[#fcfaf3] px-5 py-3.5 text-[13px] text-ink transition-colors hover:border-ink/25"
                >
                  <span className="flex items-center gap-3">
                    <CalendarDays aria-hidden="true" className="h-4 w-4 text-pine/70" />
                    Official admission page 2026â€“27
                  </span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-ink-soft" />
                </a>
                <a
                  href="https://gfcct.in/admission-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-[#fcfaf3] px-5 py-3.5 text-[13px] text-ink transition-colors hover:border-ink/25"
                >
                  <span className="flex items-center gap-3">
                    <FileText aria-hidden="true" className="h-4 w-4 text-pine/70" />
                    Admission policy, prospectus and fee structure
                  </span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-ink-soft" />
                </a>
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-[#fcfaf3] px-5 py-3.5 text-[13px] text-ink transition-colors hover:border-ink/25"
                >
                  <span className="flex items-center gap-3">
                    <Phone aria-hidden="true" className="h-4 w-4 text-pine/70" />
                    Admission office Â· {site.phone}
                  </span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-ink-soft" />
                </a>
              </div>
            </div>

            <div id="documents" className="scroll-mt-28">
              <Eyebrow>Documents</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink">
                Keep these ready.
              </h2>
              <div className="mt-4 rounded-2xl border border-gold/50 bg-gold/10 px-5 py-3.5 text-[12px] leading-relaxed text-ink/80">
                Indicative checklist. The official list is published by the college with each admission
                notification â€” confirm before you travel.
              </div>

              <ul className="mt-4 divide-y divide-line/80 rounded-2xl border border-line bg-[#fcfaf3] px-5">
                {admissionDocuments.map((document) => (
                  <li key={document.title} className="flex items-start justify-between gap-4 py-3">
                    <span className="text-[13px] text-ink">{document.title}</span>
                    {document.note ? (
                      <span className="shrink-0 text-right text-[11px] text-ink-soft">{document.note}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-heading" className="scroll-mt-28 border-t border-line/80 bg-[#f2ecdc] py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <Eyebrow>Admission enquiry</Eyebrow>
              <h2
                id="enquiry-heading"
                className="mt-4 max-w-[18ch] font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink"
              >
                Ask before you apply.
              </h2>
              <p className="mt-4 max-w-[40ch] text-[14px] leading-relaxed text-ink-soft">
                Send a question about eligibility, hostel provision, scholarships or the admission
                timeline. In the production build this reaches the admission office directly.
              </p>

              <dl className="mt-8 space-y-4 text-[13px]">
                <div>
                  <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">College office</dt>
                  <dd className="mt-1">
                    <a href={site.phoneHref} className="text-ink hover:text-pine">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">Email</dt>
                  <dd className="mt-1">
                    <a href={site.emailHref} className="text-ink hover:text-pine">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">Address</dt>
                  <dd className="mt-1 max-w-[32ch] leading-relaxed text-ink-soft">{site.address.full}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <TextLink href="/contact">Campus map and contact page</TextLink>
              </div>
            </div>

            <EnquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
