"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  History,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Moon,
  Settings,
  Sliders,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useRewriter } from "@/context/RewriterContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Dashboard", shortLabel: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "AI Text Generator", shortLabel: "Generator", href: "/generator", icon: Sparkles },
  { label: "History", shortLabel: "History", href: "/history", icon: History },
  { label: "Help Center", shortLabel: "Help", href: "/help", icon: HelpCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setSettingsOpen, theme, toggleTheme } = useRewriter();

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0b0c10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Brand + primary links */}
        <div className="flex min-w-0 items-center gap-4 lg:gap-7">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 sm:gap-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFD000] text-xs font-black text-zinc-950 shadow-sm sm:text-sm">
              FR
            </span>
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-bold tracking-tight text-white sm:text-base">
                Fiverr Rewriter
              </span>
              <span className="truncate text-[10px] font-medium text-zinc-400">
                by Siam
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition lg:px-3",
                    active
                      ? "bg-white/[0.08] text-white"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100",
                  )}
                >
                  <span className="lg:hidden">{item.shortLabel}</span>
                  <span className="hidden lg:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right utilities */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Desktop-only social links */}
          <SocialLinks className="hidden lg:flex" />
          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-white/[0.08] lg:block"
          />

          {/* Settings icon */}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Workspace settings"
            title="Workspace preferences"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#14161d] text-zinc-300 transition hover:border-white/20 hover:text-white"
          >
            <Settings className="h-4 w-4" />
          </button>

          {/* Sliding Pill Switch (Dark by default / Light) */}
          <button
            type="button"
            role="switch"
            aria-checked={theme === "light"}
            aria-label={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme === "dark"
                ? "Dark mode active (click for Light)"
                : "Light mode active (click for Dark)"
            }
            onClick={toggleTheme}
            className={cn(
              "relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD000]/70",
              theme === "light"
                ? "border-slate-300 bg-slate-200"
                : "border-white/15 bg-[#161822]",
            )}
          >
            <Moon
              className={cn(
                "pointer-events-none absolute left-1.5 h-3.5 w-3.5 transition-opacity",
                theme === "dark" ? "opacity-0" : "text-slate-500 opacity-70",
              )}
            />
            <Sun
              className={cn(
                "pointer-events-none absolute right-1.5 h-3.5 w-3.5 transition-opacity",
                theme === "light" ? "opacity-0" : "text-zinc-400 opacity-75",
              )}
            />
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full shadow-sm transition-transform duration-200",
                theme === "light"
                  ? "translate-x-6 bg-[#FFD000] text-zinc-950"
                  : "translate-x-0 bg-[#FFD000] text-zinc-950",
              )}
            >
              {theme === "light" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#14161d] text-zinc-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#0e1015] px-3.5 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-[#FFD000]/12 text-[#FFD000]"
                      : "text-zinc-300 hover:bg-white/[0.05] hover:text-white",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <Link
              href="/advanced"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                pathname === "/advanced"
                  ? "bg-purple-500/15 text-purple-300"
                  : "text-zinc-300 hover:bg-white/[0.05] hover:text-white",
              )}
            >
              <Sliders className="h-4 w-4" />
              <span>Advanced Mode</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
