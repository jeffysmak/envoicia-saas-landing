# Envoicia SaaS Application Flow Document

## Onboarding and Sign-In/Sign-Up
When a new visitor arrives at the Envoicia website, they land on the public marketing page. This page highlights core features like automated invoicing, client management, and subscription plans. From here, the visitor can choose to sign up or sign in via buttons in the header. Clicking the sign-up button opens the Clerk-powered authentication modal. Users have the option to register using their email and a password or to connect through a supported social provider such as Google or GitHub. Once they enter their information, Clerk verifies their email address, and they land on a welcome screen confirming account creation.

If the user already has an account, they click the sign-in button and enter their credentials or choose a social login option. Forgotten passwords are handled through a “Forgot Password” link on the sign-in form. Users enter their email, receive a reset link, and follow it to set a new password. After successful authentication, whether through sign-up or sign-in, the user is redirected to the protected dashboard area. A clear sign-out button appears in the top navigation bar, which, when clicked, ends the session and returns the user to the public landing page.

## Main Dashboard or Home Page
Upon logging in, the user lands on the Envoicia dashboard. The top header displays the user’s company name and subscription status along with quick links to billing settings and notifications. Along the left side, a vertical navigation menu lists sections labeled Invoices, Clients, Analytics, and Settings. The central area of the dashboard shows a summary widget with the total number of open invoices, outstanding balances, and recent activity. Below that, a list of the five most recent invoices offers quick access to view or edit.

The navigation menu remains visible as the user moves through the app, allowing them to jump directly to any module. Each menu item highlights on hover and stays active when selected. Notification badges appear on the subscription link if a payment is due or on the clients link if a client’s onboarding is incomplete. At the bottom of the menu, the user’s profile picture and name appear, providing a quick link to profile settings and the sign-out option.

## Detailed Feature Flows and Page Transitions
When the user clicks Invoices, the invoice overview page loads, displaying a paginated list of invoices. From here, the user clicks a Create Invoice button to open a form. The form asks for a client, invoice date, due date, and line items. As the user types a client name, an auto-complete list appears drawn from the Clients table in Supabase. The user clicks to select or chooses to add a new client inline, entering company details and saving them without leaving the invoice form. Each line item row lets the user enter a description, quantity, and rate. As they type, the total updates. After adding items, the user clicks Save Invoice, a server action sends the data to Supabase, and the user is redirected back to the invoice detail page.

On the invoice detail page, the user sees a preview of the invoice with options to Edit, Download PDF, or Send via Email. Clicking Download PDF triggers a server action that generates a PDF and either opens it in a new tab or downloads it directly. Choosing Send via Email opens a small form where the user can review the recipient’s address and add a custom message before clicking Send. The system records the email event and returns the user to the detail page with a success message.

Selecting Clients from the navigation menu brings up a client list. Each client row includes name, email, and company info. The user can click Add Client to open a form, enter details, and save. Editing a client works similarly, and deleting prompts a confirmation dialog. Moving between the invoice and client sections happens instantly, preserving form state if the user returns before saving.

Choosing Analytics loads a chart page where the user sees graphs of revenue over time, outstanding balances by month, and payment status breakdowns. Filters at the top let the user narrow the data by date range or client. Each filter change updates the charts in real time.

## Settings and Account Management
Within the Settings section, users manage their profile and company information. The Profile tab displays fields for name, email, and password change. Updating any field and clicking Save writes changes to Supabase and shows a confirmation. The Company tab holds billing address, logo upload, and tax ID. Uploading a logo uses Supabase storage and immediately shows a preview.

A separate Billing tab shows the current subscription plan and renewal date. A Change Plan button opens a Stripe Checkout Session through a server route. After modifying the subscription, a webhook from Stripe updates the user’s plan details in Supabase and reflects on the Billing tab. A Manage Payment Method link takes users into the Stripe billing portal in a new window. From there, they can add cards or view past invoices. Saving changes closes the portal and returns them to the Billing tab with updated information.

Users leave the Settings section by clicking the logo or the Dashboard link in the side menu, which takes them back to the main overview without losing their place in the navigation.

## Error States and Alternate Paths
If the user attempts to access a protected route without signing in, they are redirected to the sign-in form. When a form validation error occurs—such as missing a required field on an invoice or an invalid email on the client form—the form highlights the problematic field and displays a concise error message below it. If network connectivity is lost while submitting data, a banner appears at the top of the page notifying the user of the issue and instructing them to retry once they are back online.

During payment processing, if Stripe returns a failure, the user sees a clear error screen explaining the failure and offering a retry button. In the case of webhook sync issues, the dashboard shows a warning icon next to the subscription status with a message that payments may not be up to date. Clicking the icon offers steps to resolve the problem or to contact support.

In all error scenarios, the user can navigate back to the previous page or the dashboard. Clear links and action buttons guide them to retry or to correct the data, restoring them to a normal flow.

## Conclusion and Overall App Journey
A new user begins on the marketing site, registers effortlessly with Clerk, and selects a subscription. Once payment is confirmed via Stripe and the webhook updates their status in Supabase, the user gains access to the protected dashboard. From there, they can create and manage invoices and clients, review analytics, and adjust account settings. Throughout their journey, real-time validation, responsive navigation, and clear error handling keep the experience smooth and intuitive. As the user continues to send invoices and track payments, Envoicia supports their day-to-day billing needs with a complete, end-to-end invoicing platform.