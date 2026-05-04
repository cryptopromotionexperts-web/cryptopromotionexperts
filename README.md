# CryptoGrowth

A marketing site for a crypto project growth service that helps Web3 teams attract real investors, genuine buyers, and active communities — no bots, no fake hype.

## What it is

A single-page marketing site with four service/package detail pages. Visitors can browse growth packages (Investor Acquisition, Community Builder, Buyer Activation, Full Growth Suite) and reach out via Telegram or X (Twitter) to engage.

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | TanStack Start (SSR)              |
| Frontend    | React 19, TanStack Router v1      |
| Build       | Vite 7                            |
| Styling     | Tailwind CSS 4 (dark theme)       |
| Language    | TypeScript 5.7 (strict)           |
| Deployment  | Netlify                           |

## Running locally

```bash
npm install
npm run dev
```

The dev server starts at [http://localhost:3000](http://localhost:3000). When deploying to Netlify, use the Netlify CLI for full platform emulation:

```bash
netlify dev
```

## Building for production

```bash
npm run build
```

Output goes to `dist/client` (configured in `netlify.toml`).
