# Portfolio SaaS Platform — Frontend

Multi-tenant portfolio builder built with Next.js (App Router) and TypeScript. Users can register, customize, and publish a personal portfolio site, with AI-assisted resume tools powered by the companion backend.

**Live:** https://portfoliooss.vercel.app

## Features

- Multi-tenant architecture — each user gets a personalized portfolio at `/portfolio/[username]` and tenant-specific routes under `/sites/[tenant]`
- Cookie-based authentication with secure login/register flows
- Admin dashboard for managing profile sections: about, experience, education, skills, certifications, projects, appearance/theme, and widgets
- Superadmin panel with a PIN-based access gate for platform-level user management
- AI-assisted resume parsing, scoring, and section summarization (via backend)
- SEO-ready with dynamic `sitemap.ts` and `robots.ts`
- Legal pages: Privacy Policy, Terms of Service

## Tech Stack

- Next.js (App Router), TypeScript
- Tailwind CSS
- pnpm
- Deployed on Vercel

## Architecture

This is the frontend half of a two-repo system:

- **Frontend** (this repo) — Next.js UI, multi-tenant routing, admin dashboard
- **[portfolio-backend](https://github.com/Saisrijan166/portfolio-backend)** — Spring Boot REST API, authentication, AI resume tooling, PostgreSQL persistence

## Getting Started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 in your browser. Copy `.env.example` to `.env` and configure the required variables. The backend API (see [portfolio-backend](https://github.com/Saisrijan166/portfolio-backend)) must be running for full functionality.

