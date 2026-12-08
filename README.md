# Aryan Sawant — Filmmaker & Visual Storyteller Portfolio

## Environment Variables & Deployment (Vercel + Resend)

### 1. Required Vercel Environment Variables

Set these in **Vercel Project Settings -> Environment Variables**:

| Variable | Scope | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Server (Secret) | Your Resend API key (`re_...`) used by `api/contact.ts`. Never prefix with `VITE_`. |
| `CONTACT_TO_EMAIL` | Server | Email address that receives portfolio enquiry notifications. |
| `CONTACT_FROM_EMAIL` | Server | Verified sender address in Resend (or `onboarding@resend.dev` for Resend sandbox testing). |
| `VITE_WHATSAPP_NUMBER` | Client | Your WhatsApp number in international format without `+` or spaces (e.g. `919876543210`). |

### 2. Resend Setup

1. Create an account at [resend.com](https://resend.com) and generate an API key.
2. Verify your sending domain in Resend (for production delivery to any recipient) and set `CONTACT_FROM_EMAIL` to an address on that domain.
3. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` to Vercel Environment Variables and redeploy.

### 3. Contact Settings & Editable Copy

- WhatsApp number, budget ranges, project types, and social placeholders live in `src/config/contact.ts`.
- Portfolio projects, services, packages, and FAQs live in `src/data/portfolio.ts`.
