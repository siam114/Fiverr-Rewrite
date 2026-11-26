"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search, Menu, X } from "lucide-react";

const NAV_CATEGORIES = [
  { label: "Programming & Tech", href: "/explore?category=programming-tech" },
  { label: "Graphics & Design", href: "/explore?category=graphics-design" },
  { label: "AI Services", href: "/explore?category=ai-services" },
  { label: "Digital Marketing", href: "/explore?category=digital-marketing" },
  { label: "Writing & Translation", href: "/explore?category=writing-translation" },
];

export function Navbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore");
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-2xl font-extrabold tracking-tight text-slate-900"
          >
            <span>fiverr</span>
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          </Link>

          <form
            onSubmit={handleSearch}
            className="hidden w-72 items-center overflow-hidden rounded-md border border-slate-300 bg-white focus-within:border-slate-900 md:flex lg:w-96"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What service are you looking for today?"
              className="w-full px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search services"
              className="flex h-9 items-center justify-center bg-slate-900 px-3.5 text-white transition hover:bg-slate-800"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>

        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-700 md:flex">
          <Link href="/explore" className="transition hover:text-emerald-600">
            Explore
          </Link>
          <Link
            href="/become-a-seller"
            className="transition hover:text-emerald-600"
          >
            Become a Seller
          </Link>
          <Link href="/login" className="transition hover:text-emerald-600">
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-md border border-emerald-600 px-4 py-1.5 font-semibold text-emerald-600 transition hover:bg-emerald-600 hover:text-white"
          >
            Join
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Category strip */}
      <div className="hidden border-t border-slate-100 bg-white md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-2.5 text-sm text-slate-600 sm:px-6 lg:px-8">
          {NAV_CATEGORIES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-4 flex items-center overflow-hidden rounded-md border border-slate-300"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services..."
              className="w-full px-3 py-2 text-sm text-slate-900 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search services"
              className="bg-slate-900 px-3 py-2.5 text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            <Link href="/explore" onClick={() => setMobileOpen(false)}>
              Explore Marketplace
            </Link>
            <Link href="/become-a-seller" onClick={() => setMobileOpen(false)}>
              Become a Seller
            </Link>
            <Link href="/login" onClick={() => setMobileOpen(false)}>
              Sign in
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-fit rounded-md bg-emerald-600 px-4 py-2 font-semibold text-white"
            >
              Join
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
