# Casecraft

**Turn projects into PM portfolio proof.**

Casecraft is an AI-guided portfolio builder for PM job seekers. It analyzes GitHub repos and helps you structure interview-ready case studies — with shareable portfolio pages for networking and applications.

> Built as a senior PM portfolio piece: real discovery, full MVP, metrics framework, and GTM — with the meta narrative that the builder is the ideal user.

## Status

Early scaffold. Parallel tracks in progress:

- **Discovery** — user interviews (`docs/discovery/`)
- **Product** — MVP build (this repo)

## Stack

- Next.js 16 (App Router)
- TypeScript + Tailwind CSS
- Supabase (auth + DB — coming soon)
- OpenAI (GitHub analysis + case study drafts — coming soon)

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
docs/
  discovery/     Interview script, screener, synthesis template
  product/       Vision, metrics, roadmap (coming)
src/
  app/
    page.tsx           Landing page
    dashboard/         Authenticated app (scaffold)
    u/[username]/      Public portfolio page
    case/[slug]/       Individual case study page
    api/github/        GitHub analysis endpoint (stub)
  lib/
    types/             Domain types
    constants/         Product config (AI limits, freemium)
```

## Freemium model (v1)

| Tier | AI generations | Public case studies |
|------|----------------|---------------------|
| Free | 3 per project  | 1                   |
| Pro  | Unlimited      | Unlimited           |

Paywall trigger: **AI limit hit** (after 3 generations on a project).

## Docs

- [Product vision](docs/product/vision.md)
- [Interview script](docs/discovery/interview-script.md)
- [Participant screener](docs/discovery/screener.md)
- [Synthesis template](docs/discovery/synthesis-template.md)
