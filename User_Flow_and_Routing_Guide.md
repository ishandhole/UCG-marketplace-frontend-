# ScriptFlow: Complete User Flow & Routing Guide

This document describes the exact step-by-step interactive journey a user takes through the ScriptFlow platform. It breaks down what happens on each page, what buttons are clicked, and exactly where those clicks route the user.

The platform is split into two distinct journeys: **The Brand (Client)** and **The Writer (Creator)**.

---

## Phase 1: Discovery & Onboarding (All Users)

### 1. The Landing Page (`/`)
*   **What the user sees:** A highly animated intro screen showcasing the core value of ScriptFlow (buying and selling viral UGC scripts).
*   **Interactions:**
    *   Clicking **"How it Works"** auto-scrolls the page down to the tutorial section.
    *   Clicking **"Pricing"** in the navigation routes the user to `/pricing`.
    *   Clicking the **"Get Started"** or **"Join the Platform"** buttons routes the user to **`/auth`**.

### 2. Authentication (`/auth`)
*   **What the user sees:** A clean login/signup portal asking them to choose their role.
*   **Interactions:**
    *   The user toggles between **"I'm a Brand"** and **"I'm a Writer"**.
    *   The user fills out their email/password and clicks **"Sign Up / Log In"**.
    *   **Routing Logic Based on Role Selection:**
        *   If the user selected "Brand", they are routed directly to **`/dashboard/brand`**.
        *   If the user selected "Writer", they are routed directly to **`/briefs`** (the open marketplace).

---

## Phase 2: The Brand Journey (Hiring & Managing)

Once a Brand logs in, they want to request a script, pay for it, and review submissions.

### 3. The Brand Dashboard (`/dashboard/brand`)
*   **What the user sees:** An overview of their account. They see active projects, their wallet balance, and a preview of the "Talent Pool."
*   **Interactions:**
    *   Clicking **"Create New Brief"** routes the user to **`/briefs/new`**.
    *   Clicking a **Writer's Profile Card** in the Talent Pool routes the user to that specific writer's portfolio at **`/writer/[id]`**.
    *   Clicking **"Upgrade to Pro"** routes the user to **`/subscribe`**.

### 4. Creating a Brief (`/briefs/new`)
*   **What the user sees:** A form requesting details about the script they need (Product Name, Target Audience, Video Length, Budget).
*   **Interactions:**
    *   The user fills out the form requirements.
    *   Clicking **"Submit & Fund Escrow"** saves the brief to the database and automatically routes the user to **`/checkout`**.

### 5. Funding the Escrow (`/checkout`)
*   **What the user sees:** A secure payment gateway simulator (mimicking Stripe).
*   **Interactions:**
    *   The user inputs payment details to cover the cost of the script.
    *   Clicking **"Confirm Payment"** marks the brief as 'Funded' in the system, making it visible to writers.
    *   The user is then safely routed back to **`/dashboard/brand`**, where the new brief now appears under "Active Projects."

---

## Phase 3: The Writer Journey (Finding Work & Submitting)

Once a Writer logs in, their goal is to find funded briefs, write the scripts, and get paid.

### 6. The Marketplace Feed (`/briefs`)
*   **What the user sees:** A list of all available script requests posted by brands that are currently holding funds in escrow.
*   **Interactions:**
    *   The user reviews the briefs, looking at the budget and requirements.
    *   Clicking **"Accept Brief & Submit Script"** on a specific brief routes the user to the submission portal at **`/briefs/submit`**.

### 7. Script Submission (`/briefs/submit`)
*   **What the user sees:** A rich text editor or form where the writer can input the 3-part UGC structure: The Hook, The Body/Narrative, and The Call to Action.
*   **Interactions:**
    *   The writer types out their completed script.
    *   Clicking **"Submit to Brand"** sends the script data back to the original brand's dashboard for review.
    *   The user is then routed to a **Success Screen** or their own **`/writer/[id]`** profile page right after.

### 8. The Writer Portfolio (`/writer/[id]`)
*   **What the user sees:** The personalized profile page showcasing the writer's stats (e.g., "5-Star Rating," "Scripts Delivered: 12").
*   **Interactions:**
    *   This page acts as a digital resume. Brands arriving here from the "Talent Pool" can click a **"Hire Directly"** button, which would route the brand back to `/briefs/new` with that specific writer pre-selected.

---

## Phase 4: Pro Features & Premium Support

### 9. Upgrading to Pro (`/subscribe`)
*   **What the user sees:** A marketing page selling the platform's advanced AI analytics tools.
*   **Interactions:**
    *   User selects Monthly or Yearly billing and clicks **"Upgrade Now"**.
    *   User is routed to **`/subscribe/checkout`** to set up the recurring subscription.

### 10. AI Trend Analysis (`/analysis`)
*   *Note: Only accessible if the user has a "Pro" account.*
*   **What the user sees:** A dashboard to run predictive modeling on UGC ad performance.
*   **Interactions:**
    *   User types in their industry (e.g., "Skincare").
    *   Clicking **"Run AI Analysis"** generates an instant, simulated report on trending hooks and estimated Return on Ad Spend (ROAS).

### 11. Global Omni-Present Support (`/api/chat`)
*   **What the user sees:** At *any time*, on *any page*, there is a glowing bubble in the bottom corner of the screen (the `<SupportChat />` widget).
*   **Interactions:**
    *   Clicking the bubble expands the AI Chat interface.
    *   The user types a question (e.g., "How do I get paid?").
    *   This sends a request "under the hood" to the **`/api/chat`** backend route.
    *   The Gemini AI responds instantly, providing guidance or deep-linking them to the right page (e.g., sending a link to `/pricing` or `/contact`).
