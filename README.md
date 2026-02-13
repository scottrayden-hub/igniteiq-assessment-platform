# IgniteIQ AI Readiness Assessment Platform

## Complete Production Codebase

### Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS (IgniteIQ brand system)
- **Database:** PostgreSQL via Prisma ORM
- **Auth:** NextAuth.js (credentials + magic link)
- **Email:** React Email + Resend
- **Deployment:** Vercel (recommended)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in your database URL, auth secret, and email keys

# 3. Set up the database
npx prisma generate
npx prisma db push

# 4. Seed demo data (optional)
npx prisma db seed

# 5. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
igniteiq-platform/
├── app/
│   ├── layout.tsx              # Root layout with fonts + providers
│   ├── page.tsx                # Landing page (/)
│   ├── (auth)/
│   │   ├── login/page.tsx      # Login page
│   │   └── signup/page.tsx     # Signup page
│   ├── (assessment)/
│   │   └── assessment/page.tsx # Multi-step wizard
│   ├── (dashboard)/
│   │   └── dashboard/page.tsx  # Internal admin dashboard
│   ├── scorecard/page.tsx      # Results scorecard
│   └── api/
│       ├── auth/[...nextauth]/route.ts
│       ├── assessments/route.ts
│       └── admin/route.ts
├── components/
│   ├── ui/                     # Reusable UI primitives
│   ├── layout/                 # Nav, footer, logo
│   ├── assessment/             # Wizard components
│   ├── scorecard/              # Score display components
│   └── dashboard/              # Admin components
├── lib/
│   ├── db.ts                   # Prisma client
│   ├── auth.ts                 # Auth config
│   ├── scoring.ts              # Scoring engine
│   ├── questions.ts            # Assessment questions
│   └── constants.ts            # Brand constants
├── emails/                     # React Email templates
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Demo seed data
├── styles/
│   └── globals.css             # Tailwind + brand styles
├── tailwind.config.ts          # IgniteIQ brand tokens
├── package.json
├── tsconfig.json
└── .env.example
```

---

## Environment Variables

```
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000

# Email (Resend)
RESEND_API_KEY=re_...
EMAIL_FROM=hello@igniteiq.com

# Optional
CALENDLY_URL=https://calendly.com/igniteiq/strategy-call
```

---

## Key Features
- **Landing page** with brand hero + pillar previews
- **Signup/Login** with account creation
- **Multi-step assessment wizard** (18 questions, 3 pillars)
- **Automated scoring** with weighted pillar model
- **Branded scorecard** with animated rings + contextual insights
- **Internal dashboard** for IgniteIQ team to track all assessments
- **Email notifications** on signup + assessment completion
- **PDF scorecard generation** for email delivery

---

## Scoring Model

| Pillar | Weight | Questions |
|--------|--------|-----------|
| People & Culture | 25% | 5 |
| Data & Systems | 45% | 7 |
| AI Intelligence | 30% | 6 |

**Readiness Tiers:**
- 🟢 AI-Ready: 80–100
- 🔵 Developing: 60–79
- 🟡 Emerging: 40–59
- 🔴 Foundation Needed: 0–39
