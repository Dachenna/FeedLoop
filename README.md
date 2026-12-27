# FeedLoop

FeedLoop is a powerful SaaS platform designed to streamline feedback collection and analysis. Create engaging surveys, gather valuable insights from your users, and make data-driven decisions to improve your products and services.

## Features

- **Survey Creation**: Build custom surveys with various question types
- **Real-time Analytics**: Visualize feedback data with interactive charts and dashboards
- **User Management**: Handle authentication and user roles
- **AI Analysitcs** : Have an AI analytics feature to help founders analysis the reply of there users
- **Responsive Design**: Works seamlessly across all devices
- **Dark/Light Mode**: Theme support for better user experience

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS with shadcn/ui components
- **Database**: Supabase
- **Authentication**: Supabase Auth
- **Deployment**: Vercel

## Getting Started

First, clone the repository and install dependencies:

```bash
git clone <your-repo-url>
cd feedloop
npm install
```

Set up your environment variables by copying `.env.example` to `.env.local` and filling in your Supabase credentials.

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), [https://feedloop-five.vercel.app/](https://feedloop-five.vercel.app/) with your browser to see the result.

## Paddle billing setup

Paid plans use Paddle Billing. Paddle Checkout collects payment details; the app creates transactions server-side and only activates a subscription after a verified webhook.

1. In Paddle, create four products and recurring prices: **Pro Monthly** ($9/month), **Pro Yearly** ($90/year), **Team Monthly** ($29/month), and **Team Yearly** ($240/year). Copy each price ID (`pri_...`).
2. In Paddle's developer tools, create a client-side token and an API key for the same environment (Sandbox or Live).
3. Add these environment variables to `.env.local` and to the deployment environment. Use the Sandbox Paddle credentials and IDs for local testing:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=
   APP_URL=
   NVIDIA_NIM_API_KEY=
   NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=
   NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox
   PADDLE_PRO_MONTHLY_PRICE_ID=
   PADDLE_PRO_YEARLY_PRICE_ID=
   PADDLE_TEAM_PRICE_MONTHLY_ID=
   PADDLE_TEAM_PRICE_YEARLY_ID=
   PADDLE_SECRET_TOKEN=
   PADDLE_NOTIFICATION_SECRET=
   SUPABASE_SERVICE_ROLE_KEY=
   PAYSTACK_SECRET_KEY=
   ```

4. In Paddle's developer tools, add a notification destination pointing to `https://your-domain.example/api/paddle/webhook`. Subscribe it to `transaction.completed`, `subscription.canceled`, `subscription.paused`, `subscription.past_due`, and `subscription.resumed`. Copy its endpoint's notification secret into `PADDLE_NOTIFICATION_SECRET`.
5. Ensure `SUPABASE_SERVICE_ROLE_KEY` and `NEXT_PUBLIC_SUPABASE_URL` are configured; the webhook uses them to update the paying user's profile.
6. When going live, create Live products/prices and credentials, set `NEXT_PUBLIC_PADDLE_ENVIRONMENT` to `production`, and use the matching Live price IDs. Supabase URLs and publishable keys, and Paddle client-side tokens, are intentionally public and must not contain secrets. Never use a Paddle API key, notification secret, or Supabase service-role key in a `NEXT_PUBLIC_` variable.

## Project Structure

```
feedloop/
├── app/                    # Next.js app directory
│   ├── (app)/             # Protected app routes
│   ├── (landing)/         # Public landing pages
│   └── auth/              # Authentication pages
├── components/            # Reusable UI components
├── lib/                   # Utility functions and configs
└── public/                # Static assets
```

## Contributing

We welcome contributions! Please read our contributing guidelines and code of conduct.

## License

This project is licensed under the MIT License.
