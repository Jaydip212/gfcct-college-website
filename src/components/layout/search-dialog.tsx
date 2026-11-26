"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search, X } from "lucide-react";
import { searchIndex } from "@/lib/search-index";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState({ query: "", index: 0 });
  const activeIndex = active.query === query ? active.index : 0;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return searchIndex.filter((entry) => entry.group === "Programme" || entry.group === "Page").slice(0, 8);
    }
    const terms = q.split(/\s+/);
    return searchIndex
      .map((entry) => {
        const haystack = `${entry.title} ${entry.description} ${entry.keywords}`.toLowerCase();
        const score = terms.reduce((total, term) => (haystack.includes(term) ? total + 1 : total), 0);
        return { entry, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((item) => item.entry);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive({ query, index: results.length ? (activeIndex + 1) % results.length : 0 });
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive({
          query,
          index: results.length ? (activeIndex - 1 + results.length) % results.length : 0,
        });
      }
      if (event.key === "Enter" && results[activeIndex]) {
        event.preventDefault();
        onClose();
        router.push(results[activeIndex].href);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, results, activeIndex, router, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-deep/50 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the website"
        className="relative w-full max-w-[640px] overflow-hidden rounded-3xl border border-line bg-cream shadow-[0_40px_100px_-40px_rgba(7,43,39,0.7)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search aria-hidden="true" className="h-4 w-4 text-ink-soft" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder="Search programmes, faculty, noticesâ€¦"
            aria-label="Search query"
            className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-soft/70"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="text-ink-soft hover:text-ink">
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[52vh] overflow-y-auto py-2">
          {results.length === 0 ? (
            <p className="px-5 py-8 text-sm text-ink-soft">
              No results for â€œ{query}â€. Try a programme name, department or the word â€œadmissionâ€.
            </p>
          ) : (
            <ul aria-label="Search results">
              {results.map((entry, index) => (
                <li key={`${entry.group}-${entry.title}`}>
                  <Link
                    href={entry.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive({ query, index })}
                    className={`flex items-start justify-between gap-4 px-5 py-3 transition-colors ${
                      index === activeIndex ? "bg-cream-2" : ""
                    }`}
                  >
                    <span>
                      <span className="block text-[13.5px] font-medium text-ink">{entry.title}</span>
                      <span className="mt-0.5 block text-[12px] text-ink-soft">{entry.description}</span>
                    </span>
                    <span className="mt-0.5 shrink-0 text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                      {entry.group}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-5 py-3 text-[11px] text-ink-soft">
          <span className="flex items-center gap-1.5">
            <CornerDownLeft aria-hidden="true" className="h-3 w-3" /> to open
          </span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
