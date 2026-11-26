"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "@/components/cards/news-card";
import type { NewsItem } from "@/types/content";

const categories = ["All", "Campus Life", "Events", "Sports", "NSS", "Academic"] as const;

export function NewsList({ items }: { items: NewsItem[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () => (category === "All" ? items : items.filter((item) => item.category === category)),
    [items, category],
  );

  return (
    <div>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 no-scrollbar" role="group" aria-label="Filter news by category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`shrink-0 rounded-full border px-4 py-2 text-[12px] transition-colors ${
              category === item
                ? "border-deep bg-deep text-cream"
                : "border-line text-ink/75 hover:border-ink/30 hover:bg-cream-2"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-4 text-[12px] text-ink-soft">
        {filtered.length} {filtered.length === 1 ? "update" : "updates"}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-8 text-center text-[13px] text-ink-soft">
          Nothing published in this category yet.
        </p>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {filtered.map((item) => (
            <NewsCard key={item.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
