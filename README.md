# Accredian Enterprise — Next.js Clone

A high-fidelity, production-ready recreation of the [Accredian Enterprise](https://enterprise.accredian.com/) website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## 🚀 Live Demo

> Deploy with Vercel in 90 seconds — see deployment steps below.

---

## ✅ Features Implemented

| Feature | Status | Details |
|---|---|---|
| **Lead Capture Form** | ✅ | Full validation, success state, real API call |
| **API Integration** | ✅ | `POST /api/contact` stores leads to JSON, `GET` retrieves all |
| **SEO Improvements** | ✅ | Title, meta description, keywords, Open Graph tags |
| **Performance Optimization** | ✅ | `next/font` for Inter, intersection observers for lazy animation, no layout shift |
| **Animations / Advanced UI** | ✅ | Count-up stats, marquee, scroll-triggered fade-ins, floating cards |
| **Responsive Design** | ✅ | Mobile-first, tested across all breakpoints |
| **Reusable Components** | ✅ | 10 isolated components, each self-contained |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/contact/route.ts     # Lead capture API (POST + GET)
│   ├── globals.css              # Global styles & keyframe animations
│   ├── layout.tsx               # Root layout + full SEO metadata
│   └── page.tsx                 # Page assembly
└── components/
    ├── Navbar.tsx               # Fixed nav with scroll-aware styling
    ├── Hero.tsx                 # Hero with dark background + analytics card
    ├── Stats.tsx                # Animated count-up stat grid
    ├── Clients.tsx              # Infinite-scroll marquee with real logos
    ├── AccredianEdge.tsx        # Tabbed programs section (5 domains)
    ├── CAT.tsx                  # Auto-rotating platform feature showcase
    ├── HowItWorks.tsx           # 4-step interactive process
    ├── FAQs.tsx                 # Accordion FAQ (8 questions)
    ├── Testimonials.tsx         # Auto-advancing carousel (6 testimonials)
    ├── LeadCaptureForm.tsx      # Form with validation + API integration
    └── Footer.tsx               # Full footer with newsletter + social links
data/
└── leads.json                   # Local lead storage (auto-created on first submit)
```

---

## ⚙️ Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

1. Push to GitHub (see steps below)
2. Visit **[vercel.com](https://vercel.com)** → **New Project**
3. Import your GitHub repo
4. Leave all settings as default (Vercel auto-detects Next.js)
5. Click **Deploy** → live in ~90 seconds

> **Note:** The `data/leads.json` file-based storage works locally. For production, replace it with a real database (Supabase, PlanetScale, etc.).

---

## 🤖 AI Usage (Required Disclosure)

This project was built using **Antigravity** (Google DeepMind's AI coding assistant).

### Where AI Helped

| Area | AI Contribution |
|---|---|
| **Component architecture** | Suggested the full 10-component breakdown and file structure |
| **Animation patterns** | Count-up hook with `useRef` guard, intersection observer pattern |
| **Tailwind styling** | Responsive class compositions, dark/light section alternation |
| **TypeScript types** | Form types, API request/response shapes |
| **API route** | Validation logic and file-based storage pattern |
| **Content** | Realistic mock testimonials, FAQ answers, stats, program descriptions |
| **SVG logos** | All company logos (Google, Microsoft, Infosys, etc.) as inline SVGs |

### What I Reviewed & Modified

- Validated and fixed icon imports (lucide-react version compatibility)
- Converted `style jsx` blocks to proper global CSS keyframes
- Tuned color palette from rainbow/childish to professional slate/blue
- Adjusted section ordering and spacing

---

## 🧠 Approach Taken

1. **Research First** — Visited and documented the reference site before writing any code
2. **Design System** — Defined color tokens (slate-900 hero, white sections, slate-50 alternates) in a consistent rhythm
3. **Component-by-Component** — Each section is a self-contained, independently animated component
4. **Progressive Enhancement** — Content is server-rendered; animations enhance on client
5. **Accessibility** — Unique IDs on all interactive elements, ARIA labels, keyboard navigation

---

## ⭐ Bonus Features Implemented

- **Lead capture form** with client-side validation and success state
- **Next.js API route** (`/api/contact`) that stores leads to `data/leads.json`
- Leads viewable at `GET /api/contact` (admin-ready endpoint)

---

## 🔮 Improvements With More Time

1. **Database** — Replace `leads.json` with PostgreSQL via Prisma + Supabase
2. **Email Notifications** — Send lead alert emails via Resend on form submission
3. **Admin Dashboard** — Protected route to view/manage leads with auth
4. **Framer Motion** — Page transitions and more polished micro-interactions
5. **CMS Integration** — Contentful or Sanity for managing programs and testimonials dynamically
6. **A/B Testing** — Variant testing on Hero CTA text and colour
7. **Analytics** — Vercel Analytics + GA4 event tracking on all CTAs
8. **i18n** — Hindi/regional language support for broader reach
