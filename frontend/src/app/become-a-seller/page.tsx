import Link from "next/link";
import type { Metadata } from "next";
import { Briefcase, DollarSign, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Become a Seller",
};

const HIGHLIGHTS = [
  {
    icon: Briefcase,
    title: "Create your gig storefront",
    description:
      "Package your skills with Basic, Standard, and Premium tiers in minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Protected milestones & orders",
    description:
      "Clear scope, delivery timelines, and structured buyer communication.",
  },
  {
    icon: DollarSign,
    title: "Scale your freelance income",
    description:
      "Build reviews, repeat clients, and higher-ticket custom offers.",
  },
];

export default function BecomeASellerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-12">
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          Seller Onboarding
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Turn your skills into productized services
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          This route is ready for your seller onboarding wizard, profile
          creation form, and gig publisher flow.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-sm font-bold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/register"
            className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Start Selling
          </Link>
          <Link
            href="/explore"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Browse existing gigs
          </Link>
        </div>
      </div>
    </div>
  );
}
