import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import { Container } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/section";
import { formatDate } from "@/components/cards/news-card";
import { getNews, getNewsBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

interface NewsPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);

  if (!item) {
    return buildMetadata({
      title: "Update not found",
      description: "The update you are looking for could not be found.",
      path: `/news/${slug}`,
    });
  }

  return buildMetadata({
    title: item.title,
    description: item.excerpt,
    path: `/news/${item.slug}`,
    image: item.image?.src,
  });
}

export default async function NewsDetailPage({ params }: NewsPageProps) {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);

  if (!item) notFound();

  const others = (await getNews()).filter((entry) => entry.slug !== item.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow={item.category}
        title={item.title}
        lead={item.excerpt}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "News & events", href: "/news" },
          { label: item.category },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-ink-soft">
          <span className="inline-flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-pine/70" />
            <time dateTime={item.date}>{formatDate(item.date)}</time>
          </span>
          <span className="rounded-full bg-gold/25 px-3 py-1 text-ink/80">{item.category}</span>
        </div>
      </PageHeader>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <article>
              {item.image ? (
                <figure className="mb-8">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 760px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
              ) : null}

              <div className="space-y-5 text-[15.5px] leading-[1.8] text-ink-soft">
                {item.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              {item.sourceUrl ? (
                <div className="mt-8 rounded-2xl border border-line bg-[#fcfaf3] p-5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-ink-soft/80">Source</p>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] text-ink hover:text-pine"
                  >
                    Original post on gfcct.in
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : null}

              <div className="mt-10">
                <Link href="/news" className="inline-flex items-center gap-2 text-[12.5px] text-ink hover:text-pine">
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  All news and notices
                </Link>
              </div>
            </article>

            <aside className="space-y-6">
              <div className="rounded-2xl border border-line bg-[#fcfaf3] p-6">
                <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-pine">
                  More from campus
                </h2>
                <ul className="mt-4 space-y-4">
                  {others.map((entry) => (
                    <li key={entry.slug}>
                      <p className="text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">
                        {formatDate(entry.date)}
                      </p>
                      <Link
                        href={`/news/${entry.slug}`}
                        className="mt-1 block font-serif text-[1.05rem] leading-snug text-ink hover:text-pine"
                      >
                        {entry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-deep p-6 text-cream">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Admissions
                </p>
                <p className="mt-2 font-serif text-lg leading-snug">
                  BCA, B.Sc. (ECS) and M.Sc. (CS) applications are open.
                </p>
                <ButtonLink href="/admissions" variant="gold" className="mt-4 px-4 py-2 text-[12px]">
                  Admission details
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
