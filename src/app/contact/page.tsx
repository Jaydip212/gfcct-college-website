import type { Metadata } from "next";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui/section";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Greenfingers College of Computer and Technology, Akluj — address, phone, email and campus map.",
  path: "/contact",
});

const contactCards = [
  {
    title: "Campus address",
    icon: MapPin,
    lines: [site.address.line1, `${site.address.line2}, ${site.address.district}`, site.address.pin],
    action: { label: "Open in Google Maps", href: site.mapsLink, external: true },
  },
  {
    title: "College office",
    icon: Phone,
    lines: [site.phone, "Admission and general enquiries"],
    action: { label: "Call the office", href: site.phoneHref, external: false },
  },
  {
    title: "Email",
    icon: Mail,
    lines: [site.email, "Admissions, documents and general queries"],
    action: { label: "Send an email", href: site.emailHref, external: false },
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Come to Akluj, or call the office."
        lead="The campus sits inside Shivratna Knowledge City at Yashwantnagar, on Shivamrut Road. The office handles admissions, documents and general enquiries."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="flex h-full flex-col rounded-2xl border border-line bg-[#fcfaf3] p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-pine/10 text-pine">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h2 className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    {card.title}
                  </h2>
                  <div className="mt-2 space-y-0.5">
                    {card.lines.map((line) => (
                      <p key={line} className="text-[13.5px] leading-relaxed text-ink">
                        {line}
                      </p>
                    ))}
                  </div>
                  <a
                    href={card.action.href}
                    target={card.action.external ? "_blank" : undefined}
                    rel={card.action.external ? "noopener noreferrer" : undefined}
                    className="mt-auto pt-5 text-[12px] font-medium text-pine underline decoration-pine/30 underline-offset-4 hover:text-ink"
                  >
                    {card.action.label}
                  </a>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-[#f2ecdc] p-4 text-[12.5px] leading-relaxed text-ink-soft">
            <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
            <p>
              Office hours follow the college working calendar and change during vacations and
              examination periods. Call ahead before travelling for document verification.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="map" className="border-t border-line/80 py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
            <div>
              <Eyebrow>Find the campus</Eyebrow>
              <h2
                id="map"
                className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink"
              >
                Shivratna Knowledge City, Yashwantnagar.
              </h2>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink-soft">
                Akluj is in Tal. Malshiras, Dist. Solapur. The campus is on Shivamrut Road at
                Yashwantnagar, within the Shivratna Knowledge City education campus.
              </p>

              <dl className="mt-6 space-y-4 text-[13px]">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/80">Full address</dt>
                  <dd className="mt-1 leading-relaxed text-ink">{site.address.full}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/80">Nearest town</dt>
                  <dd className="mt-1 text-ink">Akluj, Solapur district</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href={site.mapsLink} external>
                  <Navigation aria-hidden="true" className="h-4 w-4" />
                  Get directions
                </ButtonLink>
                <ButtonLink href="/admissions#enquiry" variant="outline">
                  Admission enquiry
                </ButtonLink>
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-line bg-cream-2">
              <iframe
                title="Map showing Greenfingers College of Computer and Technology, Akluj"
                src={site.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full lg:h-[460px]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <SectionHeading
            eyebrow="Which desk?"
            title="Route your question"
            lead="Admission questions, document verification and general campus enquiries are handled by the college office."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
              <h3 className="font-serif text-[1.15rem] text-ink">Admissions</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
                Eligibility, intake, registration and document verification for BCA, B.Sc. (ECS) and
                M.Sc. (CS).
              </p>
              <a href={site.phoneHref} className="mt-3 inline-block text-[12px] text-pine underline underline-offset-4">
                {site.phone}
              </a>
            </div>
            <div className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
              <h3 className="font-serif text-[1.15rem] text-ink">Examination &amp; records</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
                University examination notices, marksheets, certificates and academic records.
              </p>
              <a href={site.emailHref} className="mt-3 inline-block text-[12px] text-pine underline underline-offset-4">
                {site.email}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
