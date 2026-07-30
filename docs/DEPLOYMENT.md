# Deployment Guide

1. Provision PostgreSQL.
2. Set `DATABASE_URL`, `AUTH_SECRET`, and `NEXT_PUBLIC_APP_URL`.
3. Install dependencies: `npm ci`.
4. Generate Prisma: `npx prisma generate`.
5. Deploy schema: `npx prisma migrate deploy` or initial `npx prisma db push`.
6. Build: `npm run build`.
7. Start: `npm start`.

Recommended production services: Vercel/Fly/Render/Railway for app hosting, Neon/Supabase/RDS for PostgreSQL, Stripe for billing, Resend for email, Twilio for SMS/WhatsApp, Cloudinary/S3 for media, PostHog/Sentry for analytics/monitoring.
