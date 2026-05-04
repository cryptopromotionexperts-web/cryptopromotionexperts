# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A marketing site for a crypto project growth consultancy. Visitors see a hero section, key stats, four service packages, and a "why us" section, then can contact via Telegram or X. Each package has a detail page. Built with TanStack Start and deployed on Netlify.

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | TanStack Start (SSR)              |
| Frontend    | React 19, TanStack Router v1      |
| Build       | Vite 7                            |
| Styling     | Tailwind CSS 4                    |
| Language    | TypeScript 5.7 (strict)           |
| Deployment  | Netlify                           |

## Directory Structure

```
├── public/
│   ├── favicon.ico
│   └── placeholder.png          # Placeholder image used by service cards
├── src/
│   ├── data/
│   │   └── products.ts          # Service/package catalog (name, price, features, etc.)
│   ├── routes/
│   │   ├── __root.tsx           # Root layout: HTML shell, head meta, global styles
│   │   ├── index.tsx            # Home page: hero, stats, service grid, why-us, CTA
│   │   └── products/
│   │       └── $productId.tsx   # Service detail page with feature list and contact CTA
│   ├── router.tsx               # TanStack Router setup
│   └── styles.css               # Global styles: Tailwind import + dark base reset
├── netlify.toml                 # Build command, publish dir, dev server config
├── vite.config.ts               # Vite + TanStack Start + Tailwind plugins
├── tsconfig.json                # TypeScript config; @/* alias maps to src/*
└── package.json
```

## Key Concepts

### Data model (`src/data/products.ts`)
Each service is a `Product` object with `id`, `name`, `category`, `shortDescription`, `description`, `price`, and `features` (string array). The home page lists them as cards; the detail page renders the full feature list.

### Routing (TanStack Router, file-based)
- `/` → `src/routes/index.tsx` — marketing home page
- `/products/:productId` → `src/routes/products/$productId.tsx` — service detail
- API routes follow the `api.*.ts` convention if added later

### Styling
- Tailwind CSS 4 with a dark base (`bg-gray-950`, `text-white`)
- Emerald green (`emerald-400` / `emerald-500`) as the primary brand accent
- No custom CSS beyond the base reset in `styles.css`; use Tailwind utilities

### Contact CTAs
The Telegram and X (Twitter) links in `index.tsx` and `$productId.tsx` are currently placeholder `href` values (`https://t.me/` and `https://x.com/`). Update these to the real handle URLs before going live.

## Conventions

- Components: PascalCase functions exported inline in route files (no separate component files for simple pages)
- Utilities: camelCase
- Routes: kebab-case filenames
- TypeScript strict mode; use `type` keyword for type-only imports
- No comments unless the WHY is non-obvious
