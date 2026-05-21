# Nexora Web Development Portfolio

A modern, secure, one-page portfolio website for a freelance web development company. Built with Next.js App Router, Tailwind CSS, shadcn/ui, and Framer Motion.

## Features

- **Sleek Glassmorphism Design:** Dark/light mode support with smooth animated transitions.
- **Form Server Actions:** Contact form utilizes Next.js Server Actions with Zod validation.
- **Security First:** Includes Content Security Policy (CSP) headers, Server Actions, and rate-limiting setup.
- **Email & DB Integrations:** Pre-configured to easily hook up to Resend, Upstash (Redis rate-limit), and any modern Postgres/Supabase DB.
- **Fully Responsive:** Mobile-first approach using specialized breakpoints and utility classes.

## Prerequisites

- Node.js >= 18
- npm or pnpm
- Valid API keys for services if you want to enable their real integration (Resend, Upstash, Google reCAPTCHA v3).

## Setup Instructions

1. **Clone the repository.**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Copy the example environment file and fill in your keys. By default the app runs in "mock" mode if keys are not provided.
   ```bash
   cp .env.example .env.local
   ```
   Add your `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` and `RECAPTCHA_SECRET_KEY` if you wish to enforce reCAPTCHA. Add `RESEND_API_KEY` for email sending natively via Resend. Use `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for enabling Rate Limiting.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Architecture Notes

- `/app/actions/contact.ts` handles the backend submission, DB mock insertion, ratelimiting, reCAPTCHA validation and email triggers via Server Actions.
- Component structure is split by logical single-page sections in `/components/sections/*`.
- Built-in Next-Themes is configured in `layout.tsx` for easy dark/light toggles locally persisting without flash of incorrect theme.
