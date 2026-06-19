# Casecraft — Product Vision

## One-liner

Turn projects into PM portfolio proof.

## Problem

PM job seekers have real work — side projects, shipped features, discovery docs — but struggle to translate it into structured case studies that demonstrate product thinking. Generic resume tools and blank Notion templates produce shallow output. Hiring managers want problem framing, decisions, tradeoffs, and metrics.

## Solution

Casecraft analyzes a GitHub repo and guides PM job seekers through a structured case study format. AI drafts each section; the user edits and publishes a shareable portfolio page for networking and interviews.

## Target user

**Primary:** US-based PM job seeker (0–8 YOE), actively interviewing, with at least one project worth showcasing.

**Secondary:** Career-switcher into PM with technical or design background.

## MVP scope

### In scope

- Auth (Supabase)
- Add project via GitHub URL
- AI analysis → structured case study draft
- Section editor (problem, users, approach, decisions, metrics, outcomes, learnings)
- Public portfolio page (`/u/[username]`) listing all published case studies
- Individual case study page (`/case/[slug]`)
- Freemium: 3 AI generations per project; paywall on limit hit
- Basic analytics dashboard (portfolio views, funnel events)

### Out of scope (v1)

- Job application tracking
- Live Stripe billing (design freemium; simulate paywall first)
- LinkedIn integration
- Multi-user collaboration

## Positioning

**Category:** PM portfolio builder

**Not:** Job tracker (Teal, Huntr), resume parser (Jobscan), generic AI writer

**Differentiation:** PM-specific structure + GitHub-aware analysis + shareable proof pages

## Meta narrative

The builder is the ideal user: a PM job seeker building a PM portfolio product. The case study about building Casecraft becomes the flagship portfolio piece.

## Success metrics

| Metric | Type | Definition |
|--------|------|------------|
| Published case studies | North Star | Case study marked public and complete |
| First AI draft | Activation | User generates first draft within first session |
| Post-draft edit | Engagement | User edits ≥1 section after AI draft |
| Portfolio link copied | Value | User copies share link for outreach |
| AI limit → upgrade prompt | Monetization | Free user hits limit and sees upgrade CTA |
