"use client";

import { useState } from "react";
import {
  ChevronDown,
  HelpCircle,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Sidebar, type SidebarNavItem } from "@/components/layout/Sidebar";
import { HELP_FAQS } from "@/data/rewriter-data";
import { cn } from "@/lib/utils";

const HELP_SIDEBAR: SidebarNavItem[] = [
  { label: "Back to Rewriter", href: "/", icon: LayoutDashboard },
  { label: "AI Text Generator", href: "/generator", icon: Wand2 },
  { label: "Help & Safety", href: "/help", icon: HelpCircle },
];

export default function HelpCenterPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3.5 py-5 sm:px-6 sm:py-7 lg:px-10 xl:px-12">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 lg:col-span-3">
          <Sidebar
            title="Help Center"
            subtitle="Guides for safer, higher-converting Fiverr replies"
            items={HELP_SIDEBAR}
            footerNote="Tip: Avoid mentioning off-Fiverr payments, personal emails, or asking directly for 5-star reviews."
          />
        </div>

        <div className="min-w-0 space-y-6 lg:col-span-9">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Fiverr Communication Guide</span>
            </span>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Help Center & Best Practices
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Learn how to get the best results from Fiverr Rewriter while
              keeping your account safe.
            </p>
          </div>

          {/* Best Practices Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111318] p-4 sm:p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h2 className="mt-3 text-sm font-semibold text-white">
                Safe Delivery Phrasing
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Instead of asking buyers to leave a 5-star review, invite them
                to review the files and share feedback if anything needs a small
                tweak.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#111318] p-4 sm:p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFD000]/15 text-[#FFD000]">
                <Sparkles className="h-4 w-4" />
              </div>
              <h2 className="mt-3 text-sm font-semibold text-white">
                Clear Scope & Pricing
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Use Confident or Polite tone with Project Proposal purpose to
                explain why complex deliverables require fair timelines and
                budgets.
              </p>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#111318] p-5">
            <h2 className="mb-4 text-sm font-semibold text-white">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-white/[0.07]">
              {HELP_FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq.question} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-xs font-semibold text-zinc-100 hover:text-[#FFD000]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-zinc-400 transition-transform",
                          isOpen && "rotate-180 text-[#FFD000]",
                        )}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
