# Envoicia SaaS Landing Security Guidelines

This document outlines the security best practices and configuration recommendations for the **envoicia-saas-landing** repository. It ensures that as you build your invoicing and billing platform, Envoicia, you maintain a secure, robust, and compliant foundation.

---

## 1. Security by Design

- **Embed security from day one.** Integrate security reviews into every sprint, design discussion, and pull request.
- **Threat modeling.** Regularly review data flows (e.g., Clerk auth, Supabase queries, Stripe webhooks) to identify and mitigate risks.
- **Secure defaults.** Ship all features in their most restrictive configuration and require explicit opt-in to relax controls.

---

## 2. Authentication & Access Control

### 2.1 Clerk Integration

- Enforce **Multi-Factor Authentication (MFA)** for all accounts handling financial data.
- Use Clerk’s **secure session management** with strict timeouts:
  - Idle timeout ≤ 15 minutes
  - Absolute session timeout ≤ 24 hours
- Protect against session fixation by regenerating session identifiers after privilege elevation (e.g., signup → subscription purchase).

### 2.2 Role-Based Access Control

- Define minimum roles: `admin`, `user`, and `billing`.
- Enforce server-side checks in Next.js middleware and API routes. Do **not** rely on client-side role flags.

### 2.3 Stripe Webhooks

- **Validate webhook signatures** using Stripe’s signing secret to prevent replay or spoofing.
- Rate-limit the `/api/webhooks/route.ts` endpoint to mitigate DoS attempts.

---

## 3. Input Handling & Processing

- **Zod schemas** for all Server Actions and API route inputs (invoices, clients, line items).
- Use Next.js **Server Actions** only for trusted code; avoid client-provided function names.
- **Prevent SQL injection** by using Supabase’s prepared statements or the official client library.
- **Sanitize HTML** before rendering user-supplied content (e.g., invoice notes) with a vetted library such as `DOMPurify`.
- **Validate file uploads** (logos, PDFs):
  - Restrict extensions to `.png`, `.jpg`, `.pdf`
  - Limit size ≤ 5 MB
  - Store outside the webroot using Supabase Storage with fine-grained policies.

---

## 4. Data Protection & Privacy

- **TLS 1.2+** mandatory for all traffic (Next.js configured with HTTPS and HSTS).
- **Encrypt at rest** in Supabase. Verify encryption settings in the Supabase dashboard.
- **Hash passwords** (Clerk-managed) with Argon2 or bcrypt + unique salt (handled by Clerk service).
- **Secrets management**:
  - Move API keys and secrets from `.env` to a secret store (e.g., AWS Secrets Manager or HashiCorp Vault).
  - Do not commit `NEXT_PUBLIC_` keys that expose sensitive scopes.
- **PII minimization**:
  - Collect only business-necessary data.
  - Mask or redact personal data in logs and error messages.

---

## 5. API & Service Security

- **CORS policy**: Restrict `app/api/*` to your official domains only.
- **Rate limiting**: Apply a global rate limit (e.g., 100 requests/min) via Next.js middleware or API gateway.
- **Least privilege** for Supabase DB user:
  - Grant only `SELECT`, `INSERT`, `UPDATE`, `DELETE` on invoice tables.
  - Use Row-Level Security (RLS) policies to ensure user isolation.
- **Version your APIs** by prefixing routes: `/api/v1/...`.
- **Use correct HTTP verbs**: `GET` for reads, `POST` for creations, `PUT/PATCH` for updates, `DELETE` for deletions.

---

## 6. Web Application Security Hygiene

- **CSRF protection**: Next.js App Router includes built-in anti-CSRF for Server Actions. For custom APIs, enforce CSRF tokens.
- **Security headers** (via `next.config.js` or middleware):
  - `Content-Security-Policy` with strict-src, script-src, style-src
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: no-referrer-when-downgrade`
- **Secure cookies** for Clerk sessions:
  - `HttpOnly`
  - `Secure`
  - `SameSite=Strict`
- **Subresource Integrity** for any external scripts (e.g., analytics or fonts).

---

## 7. Infrastructure & Configuration Management

- **Harden Next.js server**:
  - Disable `NEXT_DEBUG` in production.
  - Remove default files and diagnostic endpoints.
- **OS and container hardening**:
  - Keep base images (e.g., `node:18-alpine`) updated.
  - Disable unnecessary services.
- **Port management**:
  - Expose only port 443 (HTTPS) to the internet.
- **Automated patching**:
  - Integrate Dependabot or Snyk for library updates.
  - Schedule regular reviews of major dependencies (Stripe SDK, Supabase client, React, Next.js).

---

## 8. Dependency Management

- **Lockfiles**:
  - Commit `package-lock.json` or `yarn.lock` to ensure reproducible builds.
- **Vulnerability scanning**:
  - CI integration with `npm audit --audit-level=moderate` or SCA tooling.
- **Limit footprint**:
  - Remove unused dependencies (e.g., testing libraries not used in production).
  - Pin direct dependencies to a fixed major version range.

---

## 9. Monitoring & Incident Response

- **Centralized logging** for authentication events, webhook deliveries, and API errors (e.g., via Datadog or AWS CloudWatch).
- **Alerting** on:
  - Elevated error rates
  - Repeated failed login or webhook signature failures
- **Incident plan**:
  - Define roles and runbooks for security incidents.
  - Conduct periodic tabletop exercises.

---

### Conclusion
Adhering to these guidelines will fortify your **envoicia-saas-landing** codebase against common threats, ensure regulatory compliance (GDPR, CCPA), and build trust with your users. Regularly revisit and update this document as Envoicia evolves and new security best practices emerge.