"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  icon: LucideIcon;
  badge?: string;
}

interface SidebarProps {
  title: string;
  subtitle?: string;
  items: SidebarNavItem[];
  footerNote?: string;
  className?: string;
}

export function Sidebar({
  title,
  subtitle,
  items,
  footerNote,
  className,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex flex-col rounded-2xl border border-white/[0.08] bg-[#111318] p-3 sm:p-4",
        className,
      )}
    >
      <div className="hidden border-b border-white/[0.07] pb-3 lg:block">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>
        )}
      </div>

      <nav className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:mt-3 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.active ?? (item.href ? pathname === item.href : false);

          const classes = cn(
            "flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition lg:w-full",
            isActive
              ? "border border-[#FFD000]/25 bg-[#FFD000]/12 text-[#FFD000]"
              : "border border-transparent text-zinc-300 hover:bg-white/[0.05] hover:text-white",
          );

          if (item.href) {
            return (
              <Link key={item.label} href={item.href} className={classes}>
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded bg-purple-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-purple-300">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          }

          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={cn(classes, "text-left")}
            >
              <span className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.badge && (
                <span className="rounded bg-purple-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-purple-300">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {footerNote && (
        <div className="mt-auto hidden pt-4 lg:block">
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-[11px] leading-relaxed text-zinc-400">
            {footerNote}
          </div>
        </div>
      )}
    </aside>
  );
}
