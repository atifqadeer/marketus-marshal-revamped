# Marketus Marshal — Digital Marketing, Web Solutions & AI Automation

Complete website redesign and full-stack TypeScript web application for **Marketus Marshal** (*"Piloting Your Journey to Digital Success"*), headquartered in Doha, Qatar and serving clients worldwide.

## Technology Stack

- **Frontend:** React 19, TypeScript, React Router, Tailwind CSS v4
- **Animations:** GSAP + ScrollTrigger, Motion for React
- **Forms & Validation:** React Hook Form, Zod
- **Icons:** Lucide React
- **Backend:** Express (`server.ts`) with Vite middleware in development and static serving in production

## Pages & Routes

- `/` — Homepage (12-section editorial flow with Hero, Who We Are, Client Showcase, 9 Core Services + SEO/SEM/Chatbots, Featured Digital Work, Why Choose Us, Impressive Outcomes, Testimonials, Free Consultation Booking, Newsletter, and Footer)
- `/about-us` (`/about` redirects to `/about-us`)
- `/services` — Filterable service catalog
- `/services/:slug` — Individual service detail pages
- `/contact-us` (`/contact` redirects to `/contact-us`)
- `/privacy-policy`, `/term-of-services` (`/terms-of-service` redirects to `/term-of-services`), `/cookie-policy`
- `/sitemap.xml` and `/robots.txt` — Dynamically generated SEO endpoints

## Environment Variables

Copy `.env.example` to `.env` and configure as needed:

- `GEMINI_API_KEY` — Runtime API key (if server-side AI features are enabled)
- `APP_URL` — Public base URL used for canonical URLs and XML sitemap generation
- `CONSULTATION_WEBHOOK_URL` — Optional HTTPS webhook URL to forward consultation and contact inquiries
- `NEWSLETTER_WEBHOOK_URL` — Optional HTTPS webhook URL to forward newsletter sign-ups

## Local Development & Build

```bash
npm install
npm run dev
```

Production build & start:

```bash
npm run build
npm start
```
