# Security

Implemented foundations:

- Auth.js secure sessions with database adapter
- Bcrypt password hashing
- Optional OAuth providers through env credentials
- Zod validation for public APIs
- Rate limiting for AI, magic links, analytics
- CSP and security headers
- Privacy-preserving IP hashing
- Audit logs for important actions
- RBAC data model
- Secure Stripe webhook signature verification

Production hardening checklist:

- Use strong `AUTH_SECRET` and TLS-only cookies.
- Move rate limiting to Redis/Upstash.
- Add bot protection on public forms.
- Configure Sentry and alerting.
- Enforce object-level authorization policies in each mutation route as custom workflows expand.
- Use malware scanning for uploaded media.
- Add DPA/privacy pages and cookie consent for regulated markets.
