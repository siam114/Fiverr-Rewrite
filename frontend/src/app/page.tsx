import Link from "next/link";
import { HeroSection } from "@/components/marketplace/HeroSection";
import { CategoryStrip } from "@/components/marketplace/CategoryStrip";
import { GigCard } from "@/components/marketplace/GigCard";
import { FEATURED_GIGS } from "@/data/marketplace";

export default function HomePage() {
  return (
    <div className="pb-16">
      <HeroSection />
      <CategoryStrip />

      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Featured services
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Hand-picked starter gigs ready to connect to your backend API.
            </p>
          </div>
          <Link
            href="/explore"
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
          >
            Browse marketplace →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_GIGS.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))}
        </div>
      </section>
    </div>
  );
}
