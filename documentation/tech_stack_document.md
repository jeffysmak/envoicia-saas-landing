# Tech Stack Document for `envoicia-saas-landing`

This document explains the technology choices behind the Envoicia SaaS landing template in plain English. It lays out how each piece of the puzzle works together, why we picked it, and how it benefits you and your end users.

## Frontend Technologies

Our goal on the frontend is to deliver a fast, responsive, and easily maintainable user interface. Here’s how we do it:

- **Next.js 14 (App Router)**
  - Provides a hybrid setup: static pages for marketing (landing page) and server-rendered or client-rendered pages for your dashboard.
  - Built-in optimizations (automatic code splitting, image handling, and SEO enhancements).

- **TypeScript**
  - Adds type checking on top of JavaScript.
  - Helps catch bugs early—especially important when handling financial data (invoices, payments).

- **Tailwind CSS**
  - A utility-first styling framework that speeds up design and keeps styles consistent.
  - Lets you build custom designs without writing a lot of custom CSS.

- **shadcn/ui (built on Radix UI)**
  - A set of pre-built, accessible UI components (buttons, form controls, dialogs).
  - Ensures consistency across your landing page and dashboard without reinventing the wheel.

- **TanStack React Query**
  - Manages data fetching and caching for dynamic parts of your dashboard (invoice lists, client data).
  - Keeps the UI in sync with your backend while minimizing unnecessary network requests.

- **Custom React Hooks**
  - Example: `use-mobile` detects mobile devices and adjusts layouts accordingly.
  - Encourages code reuse and clean separation of concerns.

## Backend Technologies

On the backend, we rely on managed services and server-side logic to handle data storage, business rules, and integrations.

- **Supabase (PostgreSQL + BaaS)**
  - Serves as the primary database for invoices, clients, users, and other records.
  - Comes with built-in authentication, storage (for things like invoice PDFs), real-time updates, and row-level security (RLS) to isolate each customer’s data.

- **Clerk**
  - Manages user signup, login, session handling, multi-factor support, and profile updates.
  - Offloads complex authentication flows so you can focus on invoicing features.

- **Stripe**
  - Handles subscription plans (Starter, Pro, Business), payment collection, and billing portal sessions.
  - Uses a webhook endpoint to sync payment and subscription events back into your Supabase database.

- **Next.js Server Actions & API Routes**
  - Server Actions let you write server-side form handlers (e.g., creating a new invoice) without a separate API layer.
  - API routes (e.g., `app/api/webhooks/route.ts`) listen for Stripe webhooks and update user subscriptions.

- **OpenAI Utilities** (optional)
  - A foundation (`utils/ai/openai.ts`) for AI-driven features such as:
    - Automated expense categorization
    - Drafting invoice reminders
    - Generating invoice summaries

## Infrastructure and Deployment

We chose tools and processes that make deploying, scaling, and maintaining the application straightforward.

- **Version Control: Git & GitHub**
  - All code lives in a Git repository, enabling collaboration and change tracking.

- **Hosting & Deployment: Vercel**
  - Native support for Next.js projects.
  - Automatic builds and zero-config deployments on every push to the main branch.

- **CI/CD: GitHub Actions (built-in with Vercel or custom)**
  - Runs tests and type checks on every pull request.
  - Ensures code quality before merging and deploying.

- **Environment Variables**
  - `.env.example` outlines the required secrets (Clerk, Supabase, Stripe, OpenAI).
  - Keys are loaded securely in each environment (development, preview, production).

- **Database Migrations**
  - Supabase’s migration system tracks changes to your database schema (e.g., adding `invoices`, `clients`, `invoice_items`).
  - Ensures everyone on your team applies the same schema updates in the same order.

## Third-Party Integrations

These services extend your platform’s capabilities right out of the box:

- **Clerk** for authentication and user management
- **Supabase** for database, real-time updates, authentication, and file storage
- **Stripe** for subscriptions, one-time payments, and billing portal access
- **OpenAI** (optional) for AI-powered invoice intelligence

Future integrations to consider:
- QuickBooks or Xero for accounting data sync
- Email services (e.g., SendGrid, Mailchimp) for invoice delivery and marketing

## Security and Performance Considerations

We’ve baked in best practices to keep your customers’ data safe and the app running smoothly.

Security:
- **Clerk Authentication** to protect access to your dashboard
- **Supabase Row-Level Security (RLS)** so each user only sees their own data
- **HTTPS everywhere** via Vercel and third-party endpoints
- **Environment variables** to store secrets out of source code
- **Input validation** (e.g., using Zod or built-in checks) to prevent bad data and injection attacks

Performance:
- **Next.js Optimizations** (automatic code splitting, image optimization, server components)
- **React Query** for intelligent data caching and background refetching
- **Tailwind CSS** for tiny, efficient production CSS builds
- **Server Actions** to reduce client-server round trips

## Conclusion and Overall Tech Stack Summary

Envoicia’s starter template is built with modern, battle-tested tools that cover everything from fast, SEO-friendly landing pages to secure, scalable invoicing dashboards. You get:

- A **Next.js + TypeScript** frontend that’s both high-performance and developer-friendly
- A robust backend on **Supabase** with built-in auth, storage, and real-time
- **Clerk** handling authentication and user sessions without extra effort
- **Stripe** for subscription management and payment processing
- **Tailwind CSS** and **shadcn/ui** for a polished, responsive UI
- Optional AI hooks via **OpenAI** for future-proofing your feature set
- Solid infrastructure: **GitHub**, **GitHub Actions**, **Vercel**, and database migrations

This combination lets you focus squarely on delivering exceptional invoicing features to your customers, while the stack handles security, scalability, and speed under the hood. Welcome to a powerful foundation for Envoicia—your invoicing and billing platform.