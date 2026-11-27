# Fiverr Rewriter

A dark-first, responsive web application built for Fiverr freelancers to **detect and convert Fiverr restricted words** (such as `payment` → `pay'ment`, `email` → `e'mail`, `whatsapp` → `whats'app`, `review` → `re'view`) and safely prepare client replies for instant copying.

## Key Features

- **Live Restricted Word Checker (`/`)**: Two-panel workspace where you paste your SMS/message on the left and immediately see the safe converted message on the right, with highlighted masked words and one-click **Copy Safe Message** or `.txt` download (`Ctrl / Cmd + Enter` supported).
- **Custom Words & Category Controls**: Toggle built-in restricted word categories (**Payment & Money**, **Email / WhatsApp / Social**, **Reviews & Ratings**, **Custom**) and add your own custom restricted words, saved in `localStorage`.
- **Flexible Mask Formats**: Switch between `pay'ment` (apostrophe default), `pay-ment` (hyphen), and `pay.ment` (dot).
- **Optional Grammar & Tone Polish**: Preserve your exact SMS wording by default, or enable optional AI-style sentence polishing with tone, writing style, and message purpose controls.
- **Bulk Check**: Convert multiple Fiverr messages separated by `---` in a single batch.
- **AI Text Generator (`/generator`)**: Craft Fiverr client replies from scratch using preset templates, category, tone, and output length selectors.
- **Advanced Mode (`/advanced`)**: Fine-tune custom instructions, formality level (`1–5`), sentence length, grammar improvement, and meaning preservation.
- **History (`/history`)**: Search, filter by tone or purpose, paginate, view side-by-side comparisons, copy again, or delete saved entries.
- **Help Center (`/help`)**: Fiverr safe-communication guidelines and FAQs.
- **Dark & Light Mode**: Defaults to **Dark** mode with a navbar pill toggle switch to switch between Dark and Light themes cleanly across all viewports (`320px` mobile up to `1600px+` desktop).

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI & Styling**: React 19, Tailwind CSS v4, Lucide React

## Project Structure

```text
Fiverr Rewrite/
├── README.md
└── frontend/
    ├── package.json
    └── src/
        ├── app/
        │   ├── page.tsx          # Main Restricted Word Checker workspace
        │   ├── generator/        # AI Text Generator page
        │   ├── advanced/         # Advanced Mode page
        │   ├── history/          # Rewrite & check history page
        │   └── help/             # Help Center & guidelines page
        ├── components/
        │   ├── layout/           # Navbar, Sidebar, AppShell
        │   ├── rewriter/         # MessageEditor, RewriteResultPanel, SettingsPanel, Modals
        │   └── ui/               # Toast, Modal, DropdownMenu, EmptyState, LoadingSkeleton
        ├── context/              # RewriterContext (state, theme, localStorage persistence)
        ├── data/                 # Sample conversations, presets, FAQs
        ├── lib/                  # Restricted word dictionary, rewrite engine, helpers
        └── types/                # TypeScript interfaces
```

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

> **Windows PowerShell note**: If PowerShell script execution policy blocks `npm`, use `npm.cmd` (e.g. `npm.cmd run dev`).

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

Run inside `frontend/`:

- `npm run dev` — Start the Next.js development server
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run lint` — Run ESLint
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
