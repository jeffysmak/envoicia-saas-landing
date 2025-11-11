# Frontend Guideline Document

This document outlines the frontend architecture, design principles, and technologies used in the `envoicia-saas-landing` project. It’s written in everyday language so that anyone can understand how the frontend is set up and how to extend or maintain it.

## Frontend Architecture

### Overall Structure
- **Next.js 14 (App Router)**: The core framework powers both the public landing page and the private invoicing dashboard. It provides server-side rendering (SSR), static site generation (SSG), and React Server Components for fast page loads and SEO-friendly content.
- **TypeScript**: Adds type safety to catch bugs early, especially important when handling financial data (invoices, payments, users).
- **Clerk**: Manages user sign-up, login, and session handling out of the box, so we don’t have to build and secure auth flows ourselves.
- **Supabase**: Acts as our PostgreSQL database with real-time capabilities and built-in authentication integration. We use it to store users, subscriptions, invoices, clients, and more.
- **Stripe**: Handles subscription plans and payment processing. Webhooks keep our database in sync with payment events.
- **Tailwind CSS**: A utility-first CSS framework that speeds up styling with prebuilt classes.
- **shadcn/ui (Radix UI + Tailwind)**: A set of accessible, production-ready UI components like buttons, dialogs, and forms.
- **TanStack React Query**: Manages data fetching, caching, and updating state across the app.

### Scalability, Maintainability, Performance
- **Modular file structure**: Separates pages (`app/`), UI components (`components/`), hooks (`hooks/`), utilities (`utils/`), and database migrations (`supabase/migrations/`).
- **Server Actions & Server Components**: Keep critical data operations on the server, reducing client-side bundle size and improving security.
- **Row-Level Security (RLS)**: Enforced in Supabase to isolate each user’s data, crucial for a multi-tenant SaaS.
- **Environment variables**: Centralized in `.env.example` and `.env` files to manage secrets (API keys, database URLs) safely.

## Design Principles

1. **Usability**
   - Simple, clear layout on both landing page and dashboard.
   - Consistent UI patterns for forms, buttons, and navigation.

2. **Accessibility**
   - All components from shadcn/ui follow ARIA guidelines.
   - Color contrasts meet WCAG standards.
   - Keyboard navigation supported across dialogs, menus, and forms.

3. **Responsiveness**
   - Mobile-first design ensures the dashboard and landing content adapt to any screen size.
   - Custom hook `use-mobile.tsx` detects device type to fine-tune layout and interactions.

4. **Performance**
   - Minimal client bundles via Next.js Server Components.
   - Lazy-loading components and images only when needed.

## Styling and Theming

### Styling Approach
- **Tailwind CSS (Utility-first)**: Write concise, descriptive classes directly in JSX (e.g., `px-4 py-2 bg-indigo-600 hover:bg-indigo-700`).
- **No CSS pre-processor** beyond Tailwind. We rely on its configuration for theming and responsive breakpoints.

### Theming and Look & Feel
- **Style**: Modern and flat design with subtle shadows for depth.
- **Color Palette**:
  - **Primary**: #4F46E5 (Indigo 600)
  - **Primary Light**: #6366F1 (Indigo 500)
  - **Accent**: #10B981 (Green 500)
  - **Neutral Light**: #F3F4F6 (Gray 100)
  - **Neutral Dark**: #1F2937 (Gray 800)
  - **Warning**: #F59E0B (Amber 500)
  - **Error**: #EF4444 (Red 500)

- **Font**:
  - **Primary**: Inter, a clean, modern sans-serif. Use via Tailwind config:
    ```js
    // tailwind.config.js
    module.exports = {
      theme: {
        fontFamily: {
          sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        },
      },
    }
    ```

## Component Structure

- **Folder organization**:
  - `app/`: Page-level components and route handlers.
  - `components/ui/`: Reusable UI building blocks (buttons, dialogs, animated hero).
  - `components/envoicia/`: Business-specific components (InvoiceForm, ClientList, DashboardAnalytics).
  - `hooks/`: Custom hooks like `useMobile` for device detection.
  - `utils/`: API clients and helper functions (`stripe/`, `supabase/`, `ai/`).

- **Reusability**:
  - Atomic components (buttons, inputs) live in `components/ui/`.
  - Composite components (invoice tables, charts) are built from atomic pieces in `components/envoicia/`.

- **Benefits**:
  - Clear separation of concerns makes it easy to find and update components.
  - Reusing small, focused components speeds development and keeps the UI consistent.

## State Management

- **TanStack React Query**:
  - Fetches and caches data for invoices, clients, and user profiles.
  - Automatically updates UI on data changes (mutations and caching).
  - Built-in retry logic for robust network handling.

- **React Context (optional)**:
  - Used for global UI state (e.g., theme toggle, mobile sidebar open state).
  - Kept minimal to avoid over-complicating state logic.

## Routing and Navigation

- **Next.js App Router**:
  - File-based routing under `app/`.
  - `app/page.tsx` is the public landing page.
  - `app/dashboard/...` holds protected routes for invoicing features.

- **Protected Routes**:
  - Wrapped with Clerk’s `withAuth` (or similar) to ensure only logged-in users can access dashboard pages.

- **Navigation Patterns**:
  - Top navigation on the landing page points to features, pricing, and login/sign-up.
  - Sidebar in the dashboard lists Dashboard, Invoices, Clients, Settings.

## Performance Optimization

1. **Server Components & Actions**:
   - Keep data fetching off the client when possible.
2. **Code Splitting**:
   - Dynamically import heavy components (charts, PDF generator) only when needed.
3. **Lazy Loading**:
   - Images optimized via Next.js `next/image`.
   - Components wrapped in `React.lazy` or Next.js’ own dynamic import API.
4. **Asset Optimization**:
   - Tailwind’s built-in Purge CSS removes unused styles in production.
   - SVG icons and small images inlined or compressed.

These strategies reduce initial load times and create a snappy experience.

## Testing and Quality Assurance

- **Unit Tests**:
  - Jest + React Testing Library for components and utility functions (e.g., invoice calculations).
- **Integration Tests**:
  - Test flows like “create invoice → view invoice list” using React Testing Library.
- **End-to-End Tests**:
  - Playwright or Cypress to simulate user journeys (sign up, subscribe, create invoice).
- **Linting & Formatting**:
  - ESLint with recommended Next.js, TypeScript, and Tailwind rules.
  - Prettier for consistent code style.
- **Type Checking**:
  - `tsc --noEmit` runs in CI to enforce type safety on every commit.

Regular test runs and code reviews ensure reliability as we build out Envoicia-specific features.

## Conclusion and Overall Frontend Summary

This guideline captures the key elements of the `envoicia-saas-landing` frontend: a modern Next.js foundation, a utility-first styling approach with Tailwind, a component-based structure for reusability, secure and scalable services (Clerk, Supabase, Stripe), and performance best practices. By following these principles and setups, you can focus on building Envoicia’s core invoicing features with confidence, knowing the underlying architecture is solid, maintainable, and ready to grow with your users’ needs.