import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsItem } from "@/types/content";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatDate(iso: string) {
  return dateFormatter.format(new Date(iso));
}

export function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[#fcfaf3] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-36px_rgba(7,43,39,0.5)]">
      {item.image ? (
        <div className={`relative w-full overflow-hidden ${featured ? "aspect-[16/9]" : "aspect-[3/2]"}`}>
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-soft">
          <span className="rounded-full bg-gold/25 px-2.5 py-1 text-ink/80">{item.category}</span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </div>

        <h3 className="mt-4 font-serif text-[1.35rem] font-medium leading-snug tracking-[-0.005em] text-ink">
          <Link href={`/news/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {item.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-ink-soft">{item.excerpt}</p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink">
          Read more
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
