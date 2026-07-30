# Vellora — AI Virtual Invitation Creator

Vellora is a production-oriented SaaS application for creating premium AI-powered interactive digital invitations. It includes a marketing site, authentication, dashboard, template marketplace, AI generator, professional editor, RSVP, guest personalization, analytics, billing/admin foundations, seed data, tests, Docker, CI, and deployment documentation.

## Brand identity

- **Name:** Vellora
- **Positioning:** premium AI invitation studio for individuals, planners, organizations, and enterprises.
- **Tagline:** AI-crafted invitations that feel personal, cinematic, and unforgettable.
- **Palette:** Ink `#111018`, Parchment `#FFF9F0`, Champagne `#F7E7CE`, Rose `#E9A7B1`, Plum `#4B244A`, Aurora `#6C5CE7`, Mint `#BFE7D5`, Gold `#C6A15B`.
- **Typography:** Inter for UI, Playfair Display for editorial invitation moments.
- **Assets:** `/public/brand/logo.svg`, `/public/brand/og.svg`, `/src/app/icon.svg`.

## Stack

- Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion-ready UI
- PostgreSQL + Prisma ORM
- Auth.js/NextAuth with credentials and env-enabled Google, GitHub, Apple, Microsoft providers
- Deterministic local AI generator plus OpenAI adapter when `OPENAI_API_KEY` is provided
- Resend magic links/email adapter, Stripe webhooks/billing models, storage env hooks
- Vitest unit tests, Playwright E2E tests, Docker, GitHub Actions CI

## Quick start

```bash
cp .env.example .env
# update AUTH_SECRET with: openssl rand -base64 32
docker compose up -d db
npm install
npm run db:generate
npm run db:deploy # or: npx prisma db push for first local experiments
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

Seed login:

- Email: `owner@vellora.app`
- Password: `Vellora123!`

## Required production configuration

Minimum production variables:

```env
NEXT_PUBLIC_APP_URL="https://your-domain.com"
DATABASE_URL="postgresql://..."
AUTH_SECRET="long-random-secret"
AUTH_TRUST_HOST=true
```

Optional integrations can be added anytime through `.env` without breaking local operation:

- OAuth: `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `AUTH_GITHUB_ID`, `AUTH_APPLE_ID`, `AUTH_MICROSOFT_ENTRA_ID_ID`, etc.
- AI: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY`, `STABILITY_API_KEY`, `ELEVENLABS_API_KEY`
- Email/SMS/WhatsApp: `RESEND_API_KEY`, `TWILIO_*`, `TELEGRAM_BOT_TOKEN`
- Payments: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_*`
- Storage: `CLOUDINARY_*` or `S3_*`
- Analytics/monitoring: `NEXT_PUBLIC_POSTHOG_KEY`, `SENTRY_DSN`

## Development commands

```bash
npm run dev          # local app
npm run typecheck    # TypeScript
npm test             # unit tests
npm run e2e          # Playwright
npm run build        # production build
npm run db:studio    # Prisma Studio
```

## Feature map

- Marketing landing page with live AI demo, pricing, SEO metadata, sitemap, robots, PWA manifest
- Dashboard overview, projects, templates, analytics, guests, billing, settings, team, admin
- AI invitation generator with multiple styles: elegant, luxury, modern, minimal, corporate, creative, formal, vintage, futuristic, artistic
- Drag-and-drop invitation editor with layers, snapping, inspector, undo/redo, version-ready model
- Template marketplace with 210 generated professional templates across 15 categories
- Interactive public invitations with envelope/animation-ready design JSON, RSVP form, QR, maps, calendar, guestbook, music hook
- Analytics model for opens, views, shares, RSVPs, duration, device, browser, OS, country, city, referrals
- Guest management model for personalized greetings, unique links, QR codes, plus-one rules
- Seating planner optimizer in `src/lib/ai.ts`
- Business models for orgs, RBAC, subscriptions, invoices, coupons, affiliates, referrals, support, feature flags, audit logs
- Security: CSP/security headers, validation with Zod, password hashing, session cookies, audit logs, rate limiting, IP hashing
- Accessibility: semantic structure, skip link, keyboard-oriented editor controls, reduced-motion CSS, WCAG-aware design recommendations
- Internationalization-ready fields and RTL-compatible styling conventions

## Deployment

### Vercel + managed Postgres

1. Create a PostgreSQL database (Neon, Supabase, RDS, Crunchy, etc.).
2. Set environment variables in Vercel.
3. Run migrations:
   ```bash
   npx prisma migrate deploy
   npm run db:seed # optional demo data
   ```
4. Deploy from GitHub or `vercel --prod`.
5. Add OAuth callback URLs:
   - `https://your-domain.com/api/auth/callback/google`
   - `https://your-domain.com/api/auth/callback/github`
   - Apple/Microsoft equivalents.
6. Add Stripe webhook endpoint: `https://your-domain.com/api/webhooks/stripe`.

### Docker

```bash
docker compose up --build
```

For production Docker, use a managed database, set strong secrets, terminate TLS at your load balancer, and run `npx prisma migrate deploy` before app start.

## Documentation

Additional docs live in `/docs`:

- `ARCHITECTURE.md`
- `API.md`
- `DEPLOYMENT.md`
- `SECURITY.md`
- `OPERATIONS.md`
- `USER_GUIDE.md`
- `ADMIN_GUIDE.md`

## License

Commercial. Replace this section with your company license terms before public distribution.
