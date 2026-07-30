# API Documentation

## GET `/api/health`
Returns database health and latency.

## POST `/api/ai/generate`
Body: event type, theme, date, time, venue, dress code, RSVP deadline, description, host, colors, style, mood, language.
Returns multiple AI invitation variants. Uses OpenAI if configured; otherwise local deterministic generation.

## GET `/api/templates`
Query: `category`, `q`. Returns marketplace templates.

## POST `/api/rsvp`
Creates an RSVP with validation and IP hashing.

## POST `/api/analytics/track`
Stores privacy-aware analytics event.

## POST `/api/magic-link`
Creates and emails/logs a magic link. Configure `RESEND_API_KEY` for delivery.

## GET `/api/magic-link/verify`
Consumes a token and creates an Auth.js-compatible database session cookie.

## POST `/api/webhooks/stripe`
Handles Stripe subscription and invoice events when Stripe env vars are configured.
