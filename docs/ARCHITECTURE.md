# Architecture

Vellora uses Next.js App Router as a full-stack BFF/application server. Server components render SEO-critical pages and dashboard data. Route handlers expose AI generation, analytics, RSVP, health, Stripe webhooks, templates, and magic-link flows. Prisma centralizes data access against PostgreSQL.

## Core domains

- Identity: User, Account, Session, VerificationToken, MFA fields
- Organizations: Organization, Membership with RBAC roles
- Creative: Template, Invitation, Version, design JSON
- Guest operations: Guest, RSVP, GuestbookEntry, Reminder, SeatingPlan
- Commerce: Subscription, Invoice, Coupon, Affiliate, Referral
- Operations: SupportTicket, FeatureFlag, AuditLog, AnalyticsEvent

## Design JSON

Invitations store a portable `InvitationDesign` object with palette, typography, animation, layers, RSVP questions, and interactive capabilities. This enables rendering in web, image, video, and social export workers.

## Scaling

- Move rate-limit buckets to Redis for multi-region deployments.
- Use background jobs (Trigger.dev, Inngest, BullMQ, or Temporal) for reminders, video rendering, storage processing, and analytics rollups.
- Store uploaded media in Cloudinary/S3 and serve via CDN.
- Partition analytics by organization or event when traffic grows.
