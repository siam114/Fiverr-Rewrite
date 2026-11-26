import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, Star, ArrowLeft } from "lucide-react";
import { FEATURED_GIGS } from "@/data/marketplace";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return FEATURED_GIGS.map((gig) => ({ slug: gig.slug }));
}

export default async function GigDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const gig = FEATURED_GIGS.find((item) => item.slug === slug);

  if (!gig) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to marketplace
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {gig.categoryLabel}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {gig.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                {gig.seller.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {gig.seller.name}
                </p>
                <p className="text-xs text-slate-500">
                  @{gig.seller.username} · {gig.seller.level}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-slate-900">
                {gig.rating.toFixed(1)}
              </span>
              <span className="text-slate-500">
                ({gig.reviewCount} reviews)
              </span>
            </div>
          </div>

          <div
            className={`mt-6 flex aspect-[16/9] items-center justify-center rounded-2xl bg-gradient-to-br ${gig.accentGradient} border border-slate-200 p-8`}
          >
            <p className="text-center text-sm font-medium text-slate-700">
              Gig gallery / portfolio preview placeholder
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              About this service
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              This starter detail view demonstrates how gig metadata, seller
              profiles, and tiered packages map cleanly to your backend schema.
              Replace the static seed data in{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                src/data/marketplace.ts
              </code>{" "}
              with your API or database queries.
            </p>
          </div>
        </div>

        <aside className="space-y-4">
          {gig.packages.map((pkg) => (
            <div
              key={pkg.tier}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">
                  {pkg.tier}
                </span>
                <span className="text-xl font-extrabold text-slate-900">
                  {formatPrice(pkg.price)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {pkg.summary}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <Clock className="h-3.5 w-3.5 text-slate-500" />
                <span>{pkg.deliveryDays}-day delivery</span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-xs text-slate-700"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-4 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Continue ({formatPrice(pkg.price)})
              </button>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
