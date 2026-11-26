import Link from "next/link";
import { Star } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { Gig } from "@/types/marketplace";

interface GigCardProps {
  gig: Gig;
}

export function GigCard({ gig }: GigCardProps) {
  return (
    <Link
      href={`/gigs/${gig.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-md"
    >
      <div
        className={cn(
          "relative flex aspect-[16/10] items-end bg-gradient-to-br p-4",
          gig.accentGradient,
        )}
      >
        <span className="rounded-md bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-2xs backdrop-blur">
          {gig.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
              {gig.seller.initials}
            </span>
            <span className="text-sm font-semibold text-slate-900">
              {gig.seller.name}
            </span>
          </div>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {gig.seller.level}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-sm font-medium leading-snug text-slate-800 transition group-hover:text-emerald-700">
          {gig.title}
        </h3>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-slate-900">
              {gig.rating.toFixed(1)}
            </span>
            <span className="text-slate-500">({gig.reviewCount})</span>
          </div>

          <div className="text-right">
            <span className="text-[11px] uppercase tracking-wide text-slate-500">
              From{" "}
            </span>
            <span className="text-base font-bold text-slate-900">
              {formatPrice(gig.startingPrice)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
