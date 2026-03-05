# ScriptFlow: The Viral UGC Script Marketplace

**ScriptFlow** is a modern platform designed to connect **Brands** with **Writers** for buying and selling viral User-Generated Content (UGC) scripts. 

Whether you're a brand looking for the perfect script to launch your next ad campaign or a talented writer looking to monetize your UGC scripting skills, ScriptFlow provides a seamless, secure, and intuitive marketplace. 

Built with scalability, sleek animations, and cutting-edge AI integrations, ScriptFlow delivers an unparalleled user experience for both creators and clients.

## ✨ Key Features

### For Brands (Clients)
*   **Brief Creation & Escrow Integration**: Create a brief specifying product name, target audience, video length, and budget. Easily fund escrow via a secure Stripe checkout.
*   **Brand Dashboard**: Manage all active projects, track your wallet balance, and browse the "Talent Pool."
*   **Direct Hiring**: Browse writer portfolios, check out their past stats, and hire them directly for your next campaign.

### For Writers (Creators)
*   **Open Marketplace**: Discover available script requests from brands with funds already held in escrow.
*   **Script Submission Portal**: A dedicated editor to structure your UGC scripts (The Hook, The Body/Narrative, and The Call to Action) and submit them directly to brands.
*   **Personalized Portfolios**: Showcase your stats (e.g., ratings, delivered scripts) to attract more clients and land bigger projects.

### Pro & Premium Features
*   **AI Trend Analysis**: Run predictive modeling on UGC ad performance. Generate simulated reports on trending hooks and estimated Return on Ad Spend (ROAS).
*   **Omni-Present AI Support**: A globally integrated AI support chat widget powered by Google's Gemini AI, available on every page to guide users, answer queries, and facilitate navigation.

## 🛠️ Tech Stack

This project is built using modern web development standards and powerful third-party tools:

*   **Framework**: [Next.js](https://nextjs.org/) (App Router, React 19)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Database/Auth**: [Supabase](https://supabase.com/) & Supabase SSR
*   **AI Integration**: `@google/generative-ai` (Gemini API)
*   **Payments**: [Stripe](https://stripe.com) Escrow Integration
*   **Animations & UI**: [Framer Motion](https://www.framer.com/motion/) and [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
*   **Charts**: [Recharts](https://recharts.org/)
*   **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these steps to get a local copy up and running:

1. **Clone the repository and install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Set up Environment Variables:**
   Copy the example environment file and fill in your Supabase, Gemini, and Stripe credentials:
   
   ```bash
   cp .env.local.example .env.local
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🗺️ App Flow & Routing Structure

ScriptFlow utilizes Next.js App Router for clean, organized navigation:

*   `/` - Landing page explaining the value proposition.
*   `/auth` - Login/Signup portal for both Brands and Writers.
*   `/dashboard/brand` - Main dashboard for Brands to manage briefs and discover talent.
*   `/briefs` - Marketplace feed for Writers to find work.
*   `/briefs/new` - Form for Brands to request new scripts.
*   `/checkout` - Secure Stripe payment gateway for funding escrow.
*   `/briefs/submit` - Writer submission portal for their structured scripts.
*   `/writer/[id]` - Writer portfolio and digital resume.
*   `/subscribe` - Upgrade to Pro marketing page for unlocking premium features.
*   `/analysis` - AI analytics dashboard for running trend and ROAS analysis (Pro feature).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute to our mission of redefining UGC script creation.
