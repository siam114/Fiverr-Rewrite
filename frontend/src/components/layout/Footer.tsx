import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Categories",
    links: [
      { label: "Programming & Tech", href: "/explore?category=programming-tech" },
      { label: "Graphics & Design", href: "/explore?category=graphics-design" },
      { label: "Digital Marketing", href: "/explore?category=digital-marketing" },
      { label: "AI Services", href: "/explore?category=ai-services" },
    ],
  },
  {
    heading: "Marketplace",
    links: [
      { label: "Explore Services", href: "/explore" },
      { label: "Become a Seller", href: "/become-a-seller" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "Next.js App Router", href: "/" },
      { label: "TypeScript Ready", href: "/" },
      { label: "Tailwind CSS v4", href: "/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xl font-extrabold tracking-tight text-slate-900"
            >
              <span>fiverr</span>
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Starter architecture for a modern freelance services marketplace.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold text-slate-900">
                {col.heading}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 Fiverr Rewrite. Starter scaffold.</p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
