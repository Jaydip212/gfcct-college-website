import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { NewsList } from "@/components/news-list";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink, Eyebrow } from "@/components/ui/section";
import { formatDate } from "@/components/cards/news-card";
import { getEvents, getNews, getNotices } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "News & events",
  description:
    "Campus updates, events and important notices from Greenfingers College of Computer and Technology, Akluj.",
  path: "/news",
});

export default async function NewsPage() {
  const [news, events, notices] = await Promise.all([getNews(), getEvents(), getNotices()]);

  return (
    <>
      <PageHeader
        eyebrow="Newsroom"
        title="News, events and notices."
        lead="Dated campus updates from the college archive, alongside notices from the admission, examination and placement desks."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "News & events" }]}
      />

      <section className="py-14 lg:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <div>
              <h2 className="sr-only">Campus news</h2>
              <NewsList items={news} />
            </div>

            <aside className="space-y-8">
              <div>
                <Eyebrow>Recent events</Eyebrow>
                <ul className="mt-4 divide-y divide-line border-t border-line">
                  {events.map((event) => (
                    <li key={event.slug} className="py-4">
                      <p className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                        <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 text-pine/70" />
                        <time dateTime={event.date}>{formatDate(event.date)}</time>
                      </p>
                      <p className="mt-1.5 font-serif text-[1.1rem] leading-snug text-ink">{event.title}</p>
                      <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">{event.description}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[11.5px] leading-relaxed text-ink-soft">
                  Upcoming events will appear here once the college calendar is connected in the backend
                  phase.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
                <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
                  Notices
                </h2>
                <ul className="mt-4 divide-y divide-line/80">
                  {notices.slice(0, 6).map((notice) => (
                    <li key={notice.id} className="py-3">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-ink-soft/80">
                        {notice.category}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-snug text-ink">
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
              </div>

              <div className="rounded-2xl bg-deep p-6 text-cream">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Admissions 2026–27
                </p>
                <p className="mt-2 font-serif text-lg leading-snug">Applications are open.</p>
                <ButtonLink href="/admissions" variant="gold" className="mt-4 px-4 py-2 text-[12px]">
                  Apply now
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
