flowchart TD
  A[Landing Page] --> B[User Sign Up\nClerk]
  B --> C[Select Subscription Plan]
  C --> D[Create Checkout Session\nStripe]
  D --> E{Payment Successful?}
  E -->|Yes| F[Stripe Webhook\nUpdate Subscription]
  E -->|No| C
  F --> G[Dashboard\nProtected Route]
  G --> H[Create Invoice]
  G --> I[Manage Clients]
  G --> J[View Reports]