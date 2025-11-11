# Project Requirements Document (PRD)

## 1. Project Overview
Envoicia is a modern, scalable invoicing and billing platform built on a ready-made starter template called `envoicia-saas-landing`. It provides both a polished marketing landing page to attract new customers and a full SaaS application where businesses and freelancers can securely sign up, pick subscription plans, and manage invoices and clients. The goal is to accelerate development by leveraging pre-configured services for user authentication, database storage, payment processing, and UI components—so you can focus on Envoicia’s unique invoicing features.

The primary problem Envoicia solves is the complexity and time it takes to build a secure, multi-tenant invoicing system from scratch. By using this template, the team can immediately deliver core functionality—user sign-up and login, subscription billing, data storage, and a responsive UI—while maintaining best practices for performance, security, and developer productivity. Success will be measured by delivering a Minimum Viable Product (MVP) within the next sprint that lets a user sign up, pay, and create their first invoice.

## 2. In-Scope vs. Out-of-Scope

### In-Scope (Version 1.0)
- Public landing page with animated hero, feature sections, and pricing tiers
- Secure user authentication and session management via Clerk
- Subscription checkout and billing portal powered by Stripe
- Protected dashboard area for authenticated users
- Supabase PostgreSQL backend with tables for users, subscriptions, invoices, clients, and invoice_items
- Row-Level Security (RLS) policies so each user only sees their own data
- CRUD interfaces: create, read, update, delete clients and invoices
- Stripe webhook handler to sync subscription status and payments to Supabase
- Responsive design using Tailwind CSS and shadcn/ui components
- State management and data fetching using TanStack React Query
- Basic AI utilities stubbed via OpenAI (for future features)

### Out-of-Scope (Planned for Later Phases)
- Automatic PDF invoice generation and attachment
- Integrations with external accounting software (QuickBooks, Xero)
- Multi-currency and multi-language support
- Mobile native apps (iOS/Android)
- Advanced AI features (expense categorization, predictive line items)
- Detailed analytics and reporting dashboards
- Bulk import/export of client or invoice data

## 3. User Flow
A new visitor lands on the Envoicia marketing site and sees an animated hero section highlighting core benefits ("Automated Invoicing," "Payment Tracking"). They scroll through feature blocks, compare pricing tiers, and click “Get Started.” They are taken to a sign-up form powered by Clerk, where they create an account using email/password or OAuth. After verification, they’re prompted to choose a subscription plan. Once payment is completed via Stripe, the app redirects them to their personal dashboard.

Inside the dashboard, the user sees a sidebar with links to “Clients,” “Invoices,” and “Account Settings.” They click “Clients” to add a new client record by filling out a form. Next, they navigate to “Invoices,” click “New Invoice,” select a client, add invoice items (description, quantity, price), and hit “Send.” The system saves the invoice in Supabase, applies RLS rules so only that user can view it, and displays the invoice list with statuses (Paid, Pending). They can also update their subscription or payment method by clicking “Billing Portal” in Account Settings, which uses Stripe’s portal session.

## 4. Core Features
- **User Authentication & Management**: Sign-up, login, logout, session management via Clerk. Supports MFA and passwordless options.
- **Subscription & Payment Processing**: Plan selection, Stripe checkout sessions, billing portal integration, Stripe webhooks for event sync.
- **Invoice Management**: CRUD operations for invoices; link invoice items to invoices; status tracking (Draft, Sent, Paid, Overdue).
- **Client Management**: CRUD operations for client profiles (name, contact info, billing address).
- **Database & Security**: Supabase PostgreSQL with migrations; Row-Level Security (RLS) to isolate tenant data.
- **Dynamic Landing Page**: Customizable hero, features, pricing modules; component-driven marketing blocks.
- **Responsive UI**: Tailwind CSS + shadcn/ui for cross-device consistency; mobile-first design hook.
- **State & Data Fetching**: TanStack React Query for caching, background refetch, optimistic updates.
- **Stripe Webhooks API**: Endpoint to handle subscription.created, invoice.payment_succeeded, etc., updating Supabase.
- **AI Utility Stubs**: OpenAI helper functions prepared for future AI-driven workflows.

## 5. Tech Stack & Tools
- **Frontend Framework**: Next.js 14 (App Router) with TypeScript
- **Styling**: Tailwind CSS; shadcn/ui (built on Radix UI)
- **Authentication**: Clerk (passwordless, social login, MFA)
- **Database**: Supabase (PostgreSQL, real-time, RLS)
- **Payment Processing**: Stripe (Checkout, Billing Portal, Webhooks)
- **State Management**: TanStack React Query
- **AI Integration**: OpenAI SDK (`utils/ai/openai.ts`) for future features
- **Dev Tools**: VS Code, GitHub (repo & actions), Prettier, ESLint

## 6. Non-Functional Requirements
- **Performance**: Page load under 500ms on desktop; dashboard interactions under 200ms
- **Security**: PCI-DSS compliance for payment flows; environment variables for secrets; RLS policies enforced
- **Scalability**: Ability to support 10,000+ users with minimal config changes; use Supabase’s auto-scaling
- **Availability**: 99.9% uptime for critical endpoints (auth, webhooks)
- **Usability**: WCAG AA accessibility for forms; Mobile-first responsive layout
- **Maintainability**: Well-documented code; consistent linting and formatting rules

## 7. Constraints & Assumptions
- **Constraints**:
  - Must use Clerk for auth and Stripe for payments as pre-integrated services
  - Supabase usage limited by plan quotas (row limits, bandwidth)
  - OpenAI API rate limits may apply for AI features
- **Assumptions**:
  - The team has valid Stripe and Supabase accounts and API keys
  - Environment variables will be managed securely (e.g., `.env` files or secrets manager)
  - Users will access via modern browsers with JavaScript enabled

## 8. Known Issues & Potential Pitfalls
- **Webhook Latency**: Stripe webhook deliveries can be delayed or retried. Implement idempotency in your handler to avoid duplicate processing.
- **RLS Misconfiguration**: Row-Level Security can lock out valid users if policies are too strict. Include test policies for each CRUD operation.
- **CORS & Redirects**: Local development may face CORS issues with Stripe redirect URLs. Ensure dev URLs are whitelisted.
- **API Rate Limits**: OpenAI or Supabase may throttle. Plan to implement exponential backoff in future AI features.
- **Form Validation Gaps**: Without rigorous validation, incorrect invoice data could be stored. Use Zod or similar schema validation on both client and server.
- **Environment Drift**: Keep `.env.example` updated. Missing or outdated environment variables can block deployments.

---

This document should serve as the single source of truth for all future technical specifications, wireframes, and implementation details. It spells out exactly what Envoicia Version 1.0 must do, what it will not do, and how users will move through the system—ensuring the AI-driven generation of subsequent artifacts is unambiguous and complete.