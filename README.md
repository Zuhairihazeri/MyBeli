<div align="center">

```
███╗   ███╗██╗   ██╗██████╗ ███████╗██╗     ██╗
████╗ ████║╚██╗ ██╔╝██╔══██╗██╔════╝██║     ██║
██╔████╔██║ ╚████╔╝ ██████╔╝█████╗  ██║     ██║
██║╚██╔╝██║  ╚██╔╝  ██╔══██╗██╔══╝  ██║     ██║
██║ ╚═╝ ██║   ██║   ██████╔╝███████╗███████╗██║
╚═╝     ╚═╝   ╚═╝   ╚═════╝ ╚══════╝╚══════╝╚═╝
```

**Discover the best homegrown Malaysian brands — all in one place.**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-mybeli.pages.dev-4a7c59?style=for-the-badge)](https://mybeli.pages.dev)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)
[![Cloudflare Pages](https://img.shields.io/badge/Deployed_on-Cloudflare_Pages-f6821f?style=for-the-badge&logo=cloudflare)](https://pages.cloudflare.com)

</div>

---

## What is MyBeli?

**MyBeli** is a clean, fast web directory for discovering Malaysian-made brands across categories like F&B, fashion, beauty, chocolate, lifestyle, and more. Built with a dark matcha aesthetic and instant fuzzy search — no login, no clutter, just brands.

> *Beli local. Support local. 🇲🇾*

---

## Features

- **Instant Search** — Fuzzy search powered by Fuse.js. Results update as you type.
- **Category Filters** — Filter by F&B, Coffee, Fashion, Beauty, Chocolate, Lifestyle, Health.
- **Brand Detail Pages** — Each brand gets its own page with description, tags, founding year, and a link to their official website.
- **Dark Matcha Theme** — A premium, earthy dark green aesthetic inspired by Malaysian nature.
- **Static & Fast** — Fully pre-rendered. No database, no server, no loading spinners.
- **Cloudflare Edge** — Deployed globally on Cloudflare Pages for lightning-fast load times.

---

## Brand Categories

| Category | Brands Include |
|---|---|
| 🍽️ F&B | Secret Recipe, Fuel Shack, NY Steak Shack, Marrybrown, myBurgerLab, Tealive |
| ☕ Coffee | San Francisco Coffee, ZUS Coffee, OldTown White Coffee |
| 👗 Fashion | Padini, Bonia, Larrie, Poney, Naelofar, Noor Arfa |
| ✨ Beauty | SimplySiti, Nurraysa |
| 🍫 Chocolate | Beryl's, Daim, Koko Loko |
| 🌿 Lifestyle | Ogawa, VIM & Co. |
| 💊 Health | Caring Pharmacy |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Search | Fuse.js (client-side fuzzy search) |
| Data | Static JSON file |
| Deployment | Cloudflare Pages |

---

## Color Palette

```
Background   #1a1f1a   ████  Deep forest dark
Surface      #242b24   ████  Card background
Primary      #4a7c59   ████  Matcha green
Accent       #6aaa7a   ████  Light matcha hover
Text         #e8e8e0   ████  Soft white
Muted        #8a9a8a   ████  Secondary text
Highlight    #c8d4a2   ████  Warm sage
```

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/Zuhairihazeri/MyBeli.git
cd MyBeli

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Adding a New Brand

Open `src/data/brands.json` and add a new entry:

```json
{
  "slug": "your-brand-slug",
  "name": "Brand Name",
  "category": "fnb",
  "description": "A short description of the brand.",
  "website": "https://www.yourbrand.com.my",
  "tags": ["tag1", "tag2", "tag3"],
  "founded": 2000,
  "headquartered": "Kuala Lumpur"
}
```

**Available categories:** `fnb` · `coffee` · `fashion` · `beauty` · `chocolate` · `lifestyle` · `health`

---

## Deployment

This project is deployed on **Cloudflare Pages** as a fully static export.

```bash
# Build the project
npm run build

# Deploy to Cloudflare Pages
npx wrangler pages deploy out --project-name mybeli --branch main --commit-dirty=true
```

---

## Project Structure

```
mybeli/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout + metadata
│   │   ├── page.tsx                # Homepage
│   │   └── brand/[slug]/page.tsx   # Brand detail page
│   ├── components/
│   │   └── mybeli/
│   │       ├── header.tsx
│   │       ├── footer.tsx
│   │       ├── search-bar.tsx
│   │       ├── category-filter.tsx
│   │       ├── brand-card.tsx
│   │       ├── brand-grid.tsx
│   │       └── brand-directory.tsx
│   ├── data/
│   │   └── brands.json             # Brand data
│   ├── lib/
│   │   └── search.ts               # Fuse.js search logic
│   └── types/
│       └── brand.ts                # TypeScript types
└── next.config.ts                  # Static export config
```

---

<div align="center">

Made with 💚 in Malaysia

*MyBeli — Beli Local, Support Local 🇲🇾*

</div>
