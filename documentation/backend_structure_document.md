# Backend Structure Document for Envoicia SaaS

This document describes the backend setup for the Envoicia invoicing and billing platform. It covers how the system is built, where it lives, and how it keeps data safe and fast. You don’t need a deep technical background to understand it.

## 1. Backend Architecture

We use a modern serverless-style architecture that combines Next.js with managed services to handle most heavy lifting. Key points:

- Next.js (App Router) handles page rendering, data fetching, and API routes in one framework.
- Server Actions and API routes let us run backend code alongside the frontend code without a separate server project.
- Clerk manages user sessions and authentication flows for sign-up, sign-in, and profile updates.
- Supabase provides a hosted PostgreSQL database, authentication layer, and file storage.
- Stripe handles all payment and subscription workflows, with webhooks to keep our data in sync.

Benefits:

- Scalability: Each part (Next.js, Supabase, Clerk, Stripe) scales independently. We don’t worry about server maintenance or capacity planning.
- Maintainability: Clear boundaries between presentation (Next.js pages/components), business logic (Server Actions, webhooks), and data (Supabase).
- Performance: Static and server-rendered pages are cached on a global CDN. Real-time updates (optional) powered by Supabase.

## 2. Database Management

We chose Supabase because it offers a complete backend-as-a-service with a relational database, authentication, and storage all in one.

- Type: SQL (PostgreSQL) managed by Supabase.
- Key services:
  - Database: PostgreSQL for relational data (users, clients, invoices).
  - Authentication: Supabase Auth sits alongside Clerk but is primarily used for service-to-service calls and real-time features.
  - Storage: For storing invoice PDFs, company logos, and other files.
- Data access:
  - We use Supabase migrations (in the `supabase/migrations/` folder) to evolve our schema over time.
  - Row-Level Security (RLS) ensures each user sees only their own data—invoices, clients, etc.
  - Helper functions in `utils/supabase/` wrap database queries with type safety and common filters (e.g., `getInvoicesForUser`).

## 3. Database Schema

### Human-Friendly Overview

- Users: Business or freelancer accounts with login credentials, profile info, and subscription status.
- Subscriptions: Records of which plan each user is on, start/end dates, and payment status.
- Clients: Contacts or companies that a user bills.
- Invoices: Billing documents created by users, linked to one client, with a status (paid, pending).
- Invoice Items: Line items attached to each invoice, with description, quantity, and unit price.

### SQL Schema (PostgreSQL)

```sql
-- Users table (managed by Clerk and Supabase)
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscriptions table
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stripe_subscription_id TEXT UNIQUE NOT NULL,
  plan_name TEXT NOT NULL,
  status TEXT NOT NULL,
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE
);

-- Clients table
CREATE TABLE clients (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  company TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Invoices table
CREATE TABLE invoices (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  invoice_number TEXT UNIQUE NOT NULL,
  status TEXT CHECK (status IN ('draft','pending','paid','overdue')) DEFAULT 'draft',
  issue_date DATE NOT NULL,
  due_date DATE,
  total_amount NUMERIC(12,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Invoice Items table
CREATE TABLE invoice_items (
  id UUID PRIMARY KEY,
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity INT NOT NULL,
  unit_price NUMERIC(12,2) NOT NULL
);
```

## 4. API Design and Endpoints

We use a mix of Next.js Server Actions (for internal calls) and REST-style API routes for third-party integrations.

- app/api/webhooks/route.ts
  - Purpose: Receive events from Stripe (e.g., subscription created, payment succeeded).
  - Workflow: Verify Stripe signature, update the `subscriptions` table, adjust user access.
- Server Actions (inside Next.js pages/components)
  - createInvoice, updateInvoice, deleteInvoice: These are functions you call directly from UI forms. They run inside the Next.js server environment and talk to Supabase.
- Utils wrappers (not exposed as HTTP endpoints)
  - `utils/stripe/createCheckoutSession`: Initiate Stripe checkout from the frontend.
  - `utils/stripe/createBillingPortalSession`: Let users manage their payment methods and plans.

These patterns keep most of our business logic close to the UI code, reduce boilerplate, and avoid maintaining a separate API server.

## 5. Hosting Solutions

- Web Application: Hosted on Vercel.
  - Global CDN for fast asset delivery and page caching.
  - Automatic scaling—no manual servers.
- Database & Auth: Supabase Cloud.
  - Managed PostgreSQL with automated backups and high availability.
  - Built-in auth and file storage.
- Authentication: Clerk Cloud Service.
  - Offloads user management and security best practices.
- Payments: Stripe (SaaS service).

Benefits:

- Reliability: Each provider offers service-level agreements (SLAs) and built-in redundancy.
- Scalability: Traffic spikes are handled automatically.
- Cost-effectiveness: Pay only for what you use and avoid DevOps overhead.

## 6. Infrastructure Components

- Load Balancer & CDN: Provided by Vercel. All requests are routed through edge servers for low latency.
- Caching:
  - Next.js ISR (Incremental Static Regeneration) for landing pages and marketing content.
  - API responses can be cached at the edge when appropriate.
- Real-time Updates: Supabase real-time channels (optional) for live invoice status updates in the dashboard.
- Storage: Supabase Storage buckets for files (e.g., generated PDF invoices, logos).

These pieces work together to ensure pages load quickly, data stays up to date, and files are stored reliably.

## 7. Security Measures

- Authentication & Authorization:
  - Clerk handles sign-up, sign-in, password resets, and multi-factor authentication.
  - Supabase Row-Level Security (RLS) ensures users only access their own records.
- Data Encryption:
  - TLS/SSL for all data in transit (between browsers, Vercel, Supabase, Stripe).
  - Encryption at rest managed by Supabase and Clerk.
- Webhook Verification:
  - We verify Stripe signatures on incoming webhooks to prevent unauthorized calls.
- Environment Variables:
  - All secrets (API keys, database URLs) live in `.env` on Vercel and are never committed to source control.

## 8. Monitoring and Maintenance

- Logging:
  - Vercel provides request logs and edge function logs.
  - Supabase logs database errors and slow queries.
  - Stripe Dashboard shows webhook deliveries and payment events.
- Error Tracking:
  - Integrate Sentry (or similar) to capture server-side errors in Next.js Actions and API routes.
- Performance Metrics:
  - Vercel Analytics for page load times and error rates.
  - Supabase Insights for query performance and usage patterns.
- Maintenance Tasks:
  - Regularly review and apply Supabase migrations for schema changes.
  - Rotate API keys and secrets periodically.
  - Update dependencies and rebuild on Vercel to pick up security patches.

## 9. Conclusion and Overall Backend Summary

Envoicia’s backend uses best-in-class managed services to deliver a reliable, secure, and scalable invoicing platform without heavy infrastructure overhead. Next.js on Vercel serves the application; Supabase provides the database, auth, and storage; Clerk secures user accounts; and Stripe handles all payments. This combination ensures:

- Rapid development and easy feature extension.
- Strong tenant isolation through RLS and verified webhooks.
- Automatic scaling and global performance via CDN and serverless functions.
- Clear separation of concerns, making the system easy to maintain and evolve.

With this setup, your team can focus on building invoicing features—like PDF generation, accounting integrations, or AI-powered suggestions—instead of worrying about servers, scaling, or low-level security configurations.