# Clement & Co. — Master Project Plan

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, architecture, or design intent.

**Brand:** Luxury European-inspired Watchmaker  
**Tagline:** "Where Time Finds Its Legacy."  
**Timeline:** 4 weeks to production launch  
**Stack:** Antigravity Pro → Next.js/Gatsby + Firebase (Cloud Firestore, Cloud Functions, Firebase Hosting, Firebase Authentication)

---

## 📋 Project Overview

### Brand Identity
- **Tone:** Formal, refined, minimalistic, premium
- **Visual Language:** Strong typography, refined layouts, premium aesthetic
- **Inspiration:** Traditional horology meets modern engineering
- **Target:** High-net-worth individuals, watch collectors, luxury consumers

### Collections Architecture
1. **Regent Collection** — Classic elegance
   - Regent Marquise
   - Regent Estoria

2. **Vanguard Collection** — Modern sophistication
   - Vanguard Chronique
   - Vanguard AeroSport

3. **Astralis Collection** — Celestial inspiration
   - Astralis Celestium
   - Astralis Noctura

4. **Special Editions** — Limited masterpieces
   - Clement Sovereign
   - Clement Imperium

---

## 🎯 Core Deliverables

### Website Sections
- [ ] **Homepage** — Hero experience, featured collections, brand essence
- [ ] **Collections** — Category landing pages with visual storytelling
- [ ] **Product Pages** — Individual watch details with 3D viewer, specs, heritage
- [ ] **Brand Heritage** — History, philosophy, craftsmanship narrative
- [ ] **Craftsmanship** — Artisan stories, watchmaking process, materials
- [ ] **Contact/Inquiry** — Premium lead capture with CTA forms
- [ ] **Newsletter** — Email subscription integration

### Technical Features
- [ ] 3D watch viewer integration (Three.js or React Three Fiber)
- [ ] Smooth scroll animations and transitions
- [ ] Premium typography system (Playfair Display, Cormorant, Crimson Pro)
- [ ] Design token system (colors, spacing, typography scales)
- [ ] Responsive design (desktop-first luxury experience)
- [ ] Firebase backend integration
- [ ] Lead capture and storage
- [ ] Newsletter subscription management
- [ ] Analytics implementation
- [ ] SEO optimization
- [ ] Performance optimization (target: <3s load time)

---

## 🛠 Tech Stack & Workflow

### Design & Frontend Generation
**Tool:** Antigravity Pro  
**Outputs:** 
- Visual design system
- Component library
- Next.js or Gatsby project export
- Design tokens (JSON/CSS variables)
- Animation definitions
- Asset optimization

### Development & Integration
**Tool:** Cursor with Claude Sonnet 4.5  
**Responsibilities:**
- Firebase backend architecture
- Firestore database schema design
- Cloud Functions implementation
- API integration layer
- Component refinement
- State management
- Error handling and validation

### Documentation
**Tool:** Claude Sonnet 4.5 (Desktop/Cursor)  
**Deliverables:**
- Architecture documentation
- Component documentation
- API documentation
- Brand system guide
- Asset inventory
- Deployment playbooks
- Maintenance checklists

### Backend & Hosting
**Platform:** Firebase  
**Services:**
- **Cloud Firestore:** Product catalog, leads, subscriptions, content
- **Cloud Functions:** Backend logic, form processing, email triggers
- **Firebase Hosting:** Staging and Production environments
- **Firebase Authentication:** Future feature for client portal

---

## 📅 4-Week Sprint Timeline

### Week 1: Foundation & Design System
**Days 1-2: Brand & Design System**
- [ ] Finalize brand color palette (2-3 primary, 4-6 neutral, accent colors)
- [ ] Typography scale and font pairings
- [ ] Spacing system (8pt or 4pt grid)
- [ ] Component inventory (buttons, cards, navigation, forms, etc.)
- [ ] Animation principles and timing functions

**Days 3-5: Homepage & Core Pages**
- [ ] Homepage design in Antigravity Pro
- [ ] Collections landing page template
- [ ] Product page template with 3D viewer space
- [ ] Navigation and footer design

**Days 6-7: Export & Setup**
- [x] Export Next.js/Gatsby project from Antigravity
- [x] Firebase project initialization
- [x] Repository setup with version control
- [x] Development environment configuration

### Week 2: Backend Architecture & Integration
**Days 8-10: Firebase Setup**
- [x] Firestore database schema design
- [x] Collections structure (products, collections, leads, subscriptions)
- [x] Security rules configuration
- [x] Cloud Functions scaffolding
- [x] Environment configuration (dev/staging/prod)

**Days 11-12: API Layer**
- [x] Product fetching functions
- [x] Lead capture endpoints
- [x] Newsletter subscription logic
- [ ] Form validation and sanitization

**Days 13-14: Frontend Integration**
- [ ] Connect Firestore to product pages
- [ ] Implement lead capture forms
- [ ] Newsletter subscription integration
- [ ] Error handling and loading states

### Week 3: Content, Features & Refinement
**Days 15-17: Content Population**
- [ ] Product data entry (8 watches minimum)
- [ ] Collection descriptions and storytelling
- [ ] Brand heritage content
- [ ] Craftsmanship narratives
- [ ] Image optimization and upload

**Days 18-19: Advanced Features**
- [ ] 3D watch viewer integration
- [ ] Scroll-triggered animations
- [ ] Lazy loading implementation
- [ ] Performance optimization

**Days 20-21: Polish & Testing**
- [ ] Cross-browser testing
- [ ] Mobile responsiveness refinement
- [ ] Accessibility audit (WCAG AA minimum)
- [ ] SEO optimization (meta tags, structured data)

### Week 4: Deployment & Launch
**Days 22-24: Staging Deployment**
- [ ] Deploy to Firebase Hosting (staging)
- [ ] End-to-end testing on staging
- [ ] Performance testing (Lighthouse scores)
- [ ] Security audit
- [ ] Stakeholder review and feedback

**Days 25-26: Production Preparation**
- [ ] Production environment setup
- [ ] Domain configuration
- [ ] SSL certificate setup
- [ ] Analytics integration (GA4)
- [ ] Monitoring setup

**Days 27-28: Launch & Documentation**
- [ ] Production deployment
- [ ] DNS configuration
- [ ] Launch checklist completion
- [ ] Documentation finalization
- [ ] Handoff materials preparation

---

## 🗂 Project Structure

```
clement-and-co/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx
│   ├── page.tsx
│   └── [slug]/
├── components/           # Reusable UI components
│   ├── ui/               # Atomic components (buttons, inputs)
│   ├── features/         # Feature-specific components
│   └── layout/           # Header, Footer
├── lib/                  # Utilities and configuration
│   ├── firebase.ts       # Firebase initialization
│   └── utils.ts          # Helper functions
├── public/               # Static assets
│   ├── assets/
│   │   ├── products/
│   │   └── ui/
│   └── favicon.ico
├── functions/            # Cloud Functions
│   ├── src/
│   │   ├── index.ts
│   │   └── triggers/
│   └── package.json
├── docs/                 # Project Documentation
│   ├── planning/         # Roadmaps, milestones
│   ├── checklists/       # QA and process checklists
│   ├── brand/            # Brand system, tokens
│   ├── architecture/     # Tech specs, diagrams
│   ├── launch/           # Marketing materials
│   ├── templates/        # Issue/PR templates
│   └── assets/           # Asset inventory
├── .firebaserc           # Firebase project aliases
├── firebase.json         # Firebase hosting config
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind configuration
└── package.json          # Project dependencies
```

---

## 🎨 Design System Foundations

### Color Palette (Proposed)
- **Primary:** Deep Navy (#0A1628), Warm Gold (#C9A961)
- **Secondary:** Charcoal (#2C3840), Ivory (#F8F6F1)
- **Neutrals:** 6-step gray scale from #FAFAFA to #1A1A1A
- **Accent:** Rose Gold (#B87D6C) for CTAs and highlights

### Typography Scale
- **Display:** 64px / 56px / 48px (Hero headlines)
- **Heading:** 40px / 32px / 24px (Section titles)
- **Body:** 18px / 16px (Paragraph text)
- **Caption:** 14px / 12px (Metadata, labels)

### Spacing System (8pt Grid)
- Base unit: 8px
- Scale: 4, 8, 16, 24, 32, 48, 64, 96, 128px

### Components
- Navigation (fixed, transparent → solid on scroll)
- Hero sections (full viewport, video/image background)
- Collection cards (hover states, elegant transitions)
- Product cards (3D preview on hover)
- Forms (minimal, elegant validation)
- Buttons (primary, secondary, text variants)
- Footer (multi-column, newsletter integration)

---

## 🔥 Firebase Architecture

### Firestore Collections

**products**
```javascript
{
  id: string,
  name: string,
  collection: string, // "regent" | "vanguard" | "astralis" | "special"
  model: string,
  description: string,
  price: number,
  currency: string,
  images: string[],
  specs: {
    movement: string,
    caseMaterial: string,
    caseDiameter: string,
    waterResistance: string,
    strap: string,
    // ... additional specs
  },
  features: string[],
  story: string,
  availability: "available" | "limited" | "sold-out",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

**collections**
```javascript
{
  id: string,
  name: string,
  slug: string,
  tagline: string,
  description: string,
  heroImage: string,
  products: string[], // product IDs
  order: number
}
```

**leads**
```javascript
{
  id: string,
  name: string,
  email: string,
  phone: string,
  message: string,
  productInterest: string,
  source: string,
  status: "new" | "contacted" | "qualified" | "converted",
  createdAt: timestamp
}
```

**subscriptions**
```javascript
{
  id: string,
  email: string,
  status: "active" | "unsubscribed",
  source: string,
  subscribedAt: timestamp
}
```

### Cloud Functions
- `submitLead` — Validates and stores contact form submissions
- `subscribeNewsletter` — Handles newsletter subscriptions
- `sendLeadNotification` — Triggers email to sales team
- `getProducts` — Fetches product catalog with filters
- `getProductById` — Retrieves single product details

---

## ✅ Launch Checklist

### Pre-Launch
- [ ] All pages functional and content-complete
- [ ] Forms tested and storing data correctly
- [ ] 3D viewer working on all supported browsers
- [ ] Mobile experience polished
- [ ] Performance: Lighthouse score >90
- [ ] SEO: Meta tags, structured data, sitemap
- [ ] Analytics tracking implemented
- [ ] Security rules tested
- [ ] Backup strategy in place

### Launch Day
- [ ] DNS records configured
- [ ] SSL certificate active
- [ ] Production deployment verified
- [ ] All links working
- [ ] Contact forms sending notifications
- [ ] Analytics receiving data
- [ ] Monitoring alerts configured

### Post-Launch
- [ ] Monitor error logs (first 48 hours)
- [ ] Check analytics for user behavior
- [ ] Gather stakeholder feedback
- [ ] Create maintenance schedule
- [ ] Plan content update calendar

---

## 📊 Success Metrics

### Performance
- Page load time: <3 seconds
- Lighthouse Performance: >90
- Core Web Vitals: All green
- Mobile experience: Seamless

### Engagement
- Time on site: >2 minutes average
- Product page views: Track top performers
- Form submissions: Monitor conversion rate
- Newsletter signups: Weekly growth tracking

### Technical
- Uptime: 99.9%
- Error rate: <0.1%
- Function execution time: <2 seconds
- Database read/write optimization

---

## 🚀 Next Steps

1. **Immediate:** Review and approve brand direction and color palette
2. **Week 1 Start:** Begin design system in Antigravity Pro
3. **Continuous:** Document decisions and maintain this master plan
4. **Regular:** Daily standups or async updates on progress

---

**Project Lead:** [Your Name]  
**Last Updated:** December 11, 2025  
**Version:** 1.0