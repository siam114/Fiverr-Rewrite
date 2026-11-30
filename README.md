# Fiverr Restricted Word Checker by Siam

Built by **Siam** — a dark-first, responsive web application for Fiverr freelancers to **detect and convert Fiverr restricted words** (such as `payment` → `pay'ment`, `email` → `e'mail`, `whatsapp` → `whats'app`, `review` → `re'view`) and safely prepare client replies for instant copying.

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

## Built-in Restricted Words (63 Words)

By default, every matched word is converted using an apostrophe (`'`), preserving the original letter casing (for example, `Payment` → `Pay'ment`). You can also switch the separator to `-` or `.`, or add your own custom words directly from the UI.

### Payment & Money (28)

| Word | Converted | Word | Converted |
| --- | --- | --- | --- |
| `payment` | `pay'ment` | `payments` | `pay'ments` |
| `pay` | `p'ay` | `paid` | `pa'id` |
| `paying` | `pay'ing` | `paypal` | `pay'pal` |
| `payoneer` | `payo'neer` | `money` | `mon'ey` |
| `dollar` | `dol'lar` | `dollars` | `dol'lars` |
| `invoice` | `in'voice` | `bank` | `ba'nk` |
| `cash` | `ca'sh` | `refund` | `re'fund` |
| `tip` | `t'ip` | `tips` | `ti'ps` |
| `stripe` | `str'ipe` | `wise` | `wi'se` |
| `skrill` | `skr'ill` | `cashapp` | `cash'app` |
| `venmo` | `ven'mo` | `zelle` | `zel'le` |
| `bkash` | `b'kash` | `nagad` | `na'gad` |
| `binance` | `bin'ance` | `bitcoin` | `bit'coin` |
| `crypto` | `cryp'to` | `usdt` | `us'dt` |

### Off-Platform Contact & Social (28)

| Word | Converted | Word | Converted |
| --- | --- | --- | --- |
| `email` | `e'mail` | `emails` | `e'mails` |
| `gmail` | `g'mail` | `yahoo` | `ya'hoo` |
| `outlook` | `out'look` | `hotmail` | `hot'mail` |
| `whatsapp` | `whats'app` | `telegram` | `tele'gram` |
| `skype` | `sky'pe` | `zoom` | `zo'om` |
| `meet` | `me'et` | `teams` | `te'ams` |
| `slack` | `sla'ck` | `discord` | `dis'cord` |
| `facebook` | `face'book` | `instagram` | `insta'gram` |
| `linkedin` | `linked'in` | `twitter` | `twit'ter` |
| `youtube` | `you'tube` | `tiktok` | `tik'tok` |
| `snapchat` | `snap'chat` | `phone` | `pho'ne` |
| `mobile` | `mob'ile` | `number` | `num'ber` |
| `contact` | `con'tact` | `outside` | `out'side` |
| `call` | `ca'll` | `calling` | `cal'ling` |

### Reviews & Ratings (7)

| Word | Converted | Word | Converted |
| --- | --- | --- | --- |
| `review` | `re'view` | `reviews` | `re'views` |
| `rating` | `ra'ting` | `ratings` | `ra'tings` |
| `feedback` | `feed'back` | `star` | `st'ar` |
| `stars` | `st'ars` | | |

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI & Styling**: React 19, Tailwind CSS v4, Lucide React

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
