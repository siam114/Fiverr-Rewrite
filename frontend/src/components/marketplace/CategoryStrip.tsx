import Link from "next/link";
import {
  Briefcase,
  Code2,
  Megaphone,
  Music,
  Palette,
  PenTool,
  Sparkles,
  Video,
} from "lucide-react";
import { CATEGORIES } from "@/data/marketplace";
import type { Category } from "@/types/marketplace";

const ICON_MAP: Record<Category["iconName"], typeof Code2> = {
  code: Code2,
  palette: Palette,
  megaphone: Megaphone,
  "pen-tool": PenTool,
  video: Video,
  sparkles: Sparkles,
  music: Music,
  briefcase: Briefcase,
};

export function CategoryStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Browse by category
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Explore core freelance verticals to kick off your next project.
          </p>
        </div>
        <Link
          href="/explore"
          className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
        >
          View all →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {CATEGORIES.map((category) => {
          const Icon = ICON_MAP[category.iconName];
          return (
            <Link
              key={category.slug}
              href={`/explore?category=${category.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <span className="mt-4 text-sm font-semibold text-slate-800">
                {category.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
