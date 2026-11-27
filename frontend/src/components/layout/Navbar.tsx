"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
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
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { useRewriter } from "@/context/RewriterContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "AI Text Generator", href: "/generator", icon: Sparkles },
  { label: "History", href: "/history", icon: History },
  { label: "Help Center", href: "/help", icon: HelpCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    notifications,
    unreadCount,
    markAllNotificationsRead,
    setSettingsOpen,
    pushToast,
    theme,
    toggleTheme,
  } = useRewriter();

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0b0c10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand + primary links */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFD000] text-sm font-black text-zinc-950 shadow-sm">
              FR
            </span>
            <span>Fiverr Rewriter</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition",
                    active
                      ? "bg-white/[0.08] text-white"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right utilities */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Notifications dropdown */}
          <DropdownMenu
            trigger={() => (
              <button
                type="button"
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#14161d] text-zinc-300 transition hover:border-white/20 hover:text-white"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#FFD000]" />
                )}
              </button>
            )}
            menuClassName="w-80 p-2"
          >
            {(close) => (
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.07] px-2 pb-2">
                  <span className="text-xs font-semibold text-white">
                    Notifications
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      markAllNotificationsRead();
                      pushToast("All notifications marked as read", undefined, "info");
                    }}
                    className="text-[11px] font-medium text-[#FFD000] hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="mt-1.5 space-y-1">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={close}
                      className={cn(
                        "cursor-pointer rounded-lg p-2.5 transition hover:bg-white/[0.05]",
                        !notif.read && "bg-purple-500/[0.06]",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-zinc-100">
                          {notif.title}
                        </span>
                        <span className="text-[10px] text-zinc-500">
                          {notif.timeAgo}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">
                        {notif.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </DropdownMenu>

          {/* Settings icon */}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Workspace settings"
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
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#14161d] text-zinc-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#0e1015] px-4 py-3 lg:hidden">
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
                    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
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
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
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
