"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search, ArrowRight } from "lucide-react";
import { POPULAR_SEARCHES } from "@/data/marketplace";

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-14 text-white shadow-sm sm:px-12 sm:py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-emerald-200">
            Fiverr Rewrite Marketplace
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl sm:leading-tight">
            Find the right{" "}
            <span className="font-serif italic font-normal text-emerald-300">
              freelance
            </span>{" "}
            service, right away.
          </h1>
          <p className="mt-4 text-base text-emerald-100/90 sm:text-lg">
            Browse vetted talent across web development, design, AI automation,
            and growth marketing.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center rounded-lg bg-white px-3.5 py-1.5 text-slate-900 shadow-sm">
              <Search className="mr-2.5 h-5 w-5 shrink-0 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for any service (e.g., Next.js, Figma, SEO)..."
                className="w-full py-2 text-sm placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-400"
            >
              <span>Search</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-emerald-200">Popular:</span>
            {POPULAR_SEARCHES.map((term) => (
              <Link
                key={term}
                href={`/explore?q=${encodeURIComponent(term)}`}
                className="rounded-full border border-white/25 px-3 py-1 text-white/90 transition hover:bg-white/15"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
