# 💄 BeautyConnect

**India's Premier Beauty Industry Talent & Operations Ecosystem Platform**

A production-ready, full-stack SaaS platform connecting beauty professionals with top salons, spas, and beauty businesses across India.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/beautyconnect)

---

## ✨ Features

### For Beauty Professionals (Free)
- 🌸 Free profile creation & portfolio uploads
- 🤖 AI-powered profile optimization & scoring
- ✅ Verification badge system
- 📊 Profile view analytics
- 💡 AI career suggestions
- 🔔 Real-time notifications

### For Salons & Employers (Subscription)
- 🔍 Advanced candidate search with AI matching
- 💾 Save & manage candidate pipelines
- 📋 AI job description generator
- 💳 Razorpay subscription billing
- 📊 Hiring analytics dashboard
- 🤝 Direct candidate contact access

### Admin Panel
- 👥 Full user management
- ✅ Candidate verification workflows
- 💰 Revenue & subscription analytics
- 📊 Platform-wide analytics
- 🛡️ Content moderation tools

### AI Features (Powered by Claude)
- 💬 BeautyBot AI support chatbot
- 🎯 Intelligent candidate-job matching
- 📝 Profile improvement suggestions
- ✍️ AI job description generation
- 🔢 Profile scoring (0–100)

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Custom Design System |
| Animations | Framer Motion |
| Backend/DB | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| AI | Anthropic Claude |
| Payments | Razorpay |
| Hosting | Vercel |
| Images | Unsplash (royalty-free) |

---

## 📁 Project Structure

```
beautyconnect/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── (public)/                 # Public pages
│   │   │   ├── page.tsx             # Homepage
│   │   │   ├── talent/              # Talent search + profiles
│   │   │   ├── pricing/             # Pricing page
│   │   │   ├── about/               # About page
│   │   │   ├── contact/             # Contact page
│   │   │   └── blog/                # Blog & resources
│   │   ├── auth/
│   │   │   ├── candidate/           # Candidate signup/login
│   │   │   └── employer/            # Employer signup/login
│   │   ├── dashboard/
│   │   │   ├── candidate/           # Candidate dashboard
│   │   │   ├── employer/            # Employer dashboard
│   │   │   └── admin/               # Admin panel
│   │   └── api/
│   │       ├── ai/
│   │       │   ├── chat/            # BeautyBot chatbot
│   │       │   └── profile-score/   # AI profile scoring
│   │       ├── candidates/          # Candidates CRUD + search
│   │       ├── employers/           # Employers CRUD
│   │       └── payments/            # Razorpay integration
│   ├── components/
│   │   ├── layout/                  # Navbar, Footer
│   │   ├── ui/                      # Reusable UI (AIChatWidget, etc.)
│   │   └── talent/                  # CandidateCard, etc.
│   ├── lib/
│   │   ├── supabase.ts              # Supabase clients
│   │   ├── utils.ts                 # Utility functions
│   │   ├── seed-data.ts             # Demo/seed data
│   │   └── database.types.ts        # Supabase type defs
│   └── types/
│       └── index.ts                 # All TypeScript types
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql  # Full DB schema
├── public/                          # Static assets
├── .env.example                     # Environment variables template
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (free)
- Anthropic API key
- Razorpay account (test mode)

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/beautyconnect.git
cd beautyconnect
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Fill in your `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxx
RAZORPAY_KEY_SECRET=your-secret

# Anthropic
ANTHROPIC_API_KEY=sk-ant-xxxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run:
   ```sql
   -- Copy and run the contents of:
   supabase/migrations/001_initial_schema.sql
   ```
3. Enable Email auth in Authentication > Settings
4. Add your app URL to Authentication > URL Configuration

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

---

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/beautyconnect)

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add ANTHROPIC_API_KEY
vercel env add NEXT_PUBLIC_RAZORPAY_KEY_ID
vercel env add RAZORPAY_KEY_SECRET

# Deploy to production
vercel --prod
```

---

## 💳 Razorpay Setup

1. Create account at [razorpay.com](https://razorpay.com)
2. Get API keys from Dashboard > Settings > API Keys
3. Add `rzp_test_*` keys for development
4. For production: complete KYC and use live keys
5. Add webhook URL: `https://yourdomain.com/api/payments/webhook`

**Subscription Plans (INR):**
| Plan | Monthly | Yearly |
|------|---------|--------|
| Starter | ₹999 | ₹8,999 |
| Professional | ₹2,499 | ₹22,499 |
| Enterprise | ₹5,999 | ₹53,999 |

---

## 🤖 AI Features Setup

The platform uses **Anthropic Claude** for:

1. **BeautyBot Chatbot** — `/api/ai/chat`
2. **Profile Scoring** — `/api/ai/profile-score`
3. **Job Descriptions** — `/api/ai/job-description` *(extend as needed)*

Ensure `ANTHROPIC_API_KEY` is set. The model used is `claude-sonnet-4-20250514`.

---

## 🗄️ API Documentation

### Candidates

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/candidates` | Search candidates |
| POST | `/api/candidates` | Create profile |
| GET | `/api/candidates/:id` | Get profile |
| PATCH | `/api/candidates/:id` | Update profile |

**GET /api/candidates query params:**
- `query` — full-text search
- `city` — filter by city
- `experience_level` — comma-separated
- `availability_status` — comma-separated
- `is_verified` — boolean
- `sort_by` — `profile_score|created_at|profile_views`
- `page`, `per_page`

### AI

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/chat` | Chat with BeautyBot |
| POST | `/api/ai/profile-score` | Score a profile |

### Payments

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payments` | Create Razorpay order |
| PUT | `/api/payments` | Verify payment |

---

## 🎨 Design System

The platform uses a custom premium design system:

**Colors:**
- Primary: Rose Gold `#C9956C`
- Dark: Obsidian `#111111`
- Light: Ivory `#FAF7F4`
- Accent: Champagne `#F5EBD8`

**Typography:**
- Display: Cormorant Garamond (serif, elegant)
- Body: Plus Jakarta Sans (modern, readable)

**Components:** Glass morphism cards, gradient buttons, animated badges, floating elements.

---

## 📊 Subscription Limits

| Feature | Starter | Professional | Enterprise |
|---------|---------|-------------|------------|
| Candidate views/mo | 50 | 300 | Unlimited |
| Saved candidates | 20 | 100 | Unlimited |
| Job postings | 2 | 10 | Unlimited |
| Contact access | 10 | 50 | Unlimited |
| AI recommendations | 5 | 50 | Unlimited |

---

## 🛡️ Security

- Row Level Security (RLS) on all Supabase tables
- JWT authentication via Supabase Auth
- Razorpay signature verification
- Environment variables for all secrets
- XSS protection headers
- No sensitive data in client bundles

---

## 🔧 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # ESLint
npm run type-check   # TypeScript check
```

---

## 📝 License

MIT License — see [LICENSE](LICENSE) file.

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 💬 Support

- **Email:** hello@beautyconnect.in
- **WhatsApp:** +91 98765 43210
- **Docs:** [docs.beautyconnect.in](https://docs.beautyconnect.in)

---

Built with ♥ in India 🇮🇳 for India's beauty community.
