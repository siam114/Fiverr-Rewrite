import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { GigCard } from "@/components/marketplace/GigCard";
import { CATEGORIES, FEATURED_GIGS } from "@/data/marketplace";

export const metadata: Metadata = {
  title: "Explore Services",
};

interface ExploreSearchParams {
  q?: string;
  category?: string;
}

async function ExploreResults({
  searchParams,
}: {
  searchParams: Promise<ExploreSearchParams>;
}) {
  const { q = "", category = "" } = await searchParams;
  const normalizedQuery = q.trim().toLowerCase();

  const filteredGigs = FEATURED_GIGS.filter((gig) => {
    const matchesCategory = category ? gig.categorySlug === category : true;
    const matchesQuery = normalizedQuery
      ? gig.title.toLowerCase().includes(normalizedQuery) ||
        gig.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        gig.seller.name.toLowerCase().includes(normalizedQuery)
      : true;
    return matchesCategory && matchesQuery;
  });

  const activeCategory = CATEGORIES.find((c) => c.slug === category);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link
          href={q ? `/explore?q=${encodeURIComponent(q)}` : "/explore"}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            !category
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-300 text-slate-700 hover:border-slate-400"
          }`}
        >
          All Categories
        </Link>
        {CATEGORIES.map((item) => {
          const params = new URLSearchParams();
          params.set("category", item.slug);
          if (q) params.set("q", q);
          const active = category === item.slug;

          return (
            <Link
              key={item.slug}
              href={`/explore?${params.toString()}`}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-slate-300 text-slate-700 hover:border-slate-400"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-slate-600">
        Showing <span className="font-semibold text-slate-900">{filteredGigs.length}</span>{" "}
        {filteredGigs.length === 1 ? "service" : "services"}
        {activeCategory ? ` in ${activeCategory.name}` : ""}
        {q ? ` for "${q}"` : ""}.
      </p>

      {filteredGigs.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGigs.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            No matching services found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or switching categories.
          </p>
          <Link
            href="/explore"
            className="mt-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Reset filters
          </Link>
        </div>
      )}
    </>
  );
}

export default function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<ExploreSearchParams>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Explore Services
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Filter freelance services by category or search query.
      </p>

      <Suspense
        fallback={
          <div className="mt-8 text-sm text-slate-500">Loading services...</div>
        }
      >
        <ExploreResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
