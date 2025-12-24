# Test Plan

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, testing strategy, or tooling decisions.

**Project:** Clement & Co. Website  
**Test Frameworks:** Jest (Unit), Cypress/Playwright (E2E), Firebase Emulators

---

## 1. Unit Tests (Jest)

**Scope:** Utility functions, isolated React Components  
**Location:** `__tests__` directories or co-located `.test.ts` files

**Key Test Cases:**
- `formatCurrency(12500)` → `"$12,500"`
- `validateEmail("invalid-email")` → `false`
- Component rendering (Snapshot tests)

**Execution Command:**
```bash
npm run test
```

**Owner:** Frontend Development Lead

---

## 2. Integration Tests (Firebase Emulators)

**Scope:** Cloud Functions, Firestore Security Rules  
**Tool:** Firebase Emulator Suite

**Key Test Cases:**

### Security Rules
- Verify public users cannot write to `products` collection
- Verify public users can write to `leads` collection
- Verify admin users can write to `products` collection

### Cloud Functions
- Verify `submitLead` creates document in Cloud Firestore
- Verify `submitLead` rejects invalid email addresses
- Verify `subscribeNewsletter` handles duplicate subscriptions correctly

**Execution Command:**
```bash
firebase emulators:exec "npm run test:integration"
```

**Owner:** Backend Development Lead

---

## 3. End-to-End Tests (Cypress)

**Scope:** Critical user journeys  
**Location:** `cypress/e2e`

**Key User Flows:**

### 1. Lead Capture Flow
1. Visit Product Page
2. Click "Inquire" button
3. Fill contact form with valid data
4. Submit form
5. Verify success message is displayed

### 2. Navigation Flow
1. Start on Home page
2. Navigate to Collection page
3. Navigate to Product Page
4. Verify URL changes correctly
5. Verify content loads on each page

### 3. Responsive Behavior
1. Switch to mobile viewport
2. Verify mobile menu opens/closes correctly
3. Verify forms are usable on mobile

**Execution Command:**
```bash
npx cypress run
```

**Owner:** QA Lead

---

## 4. Manual QA

**Scope:** Visual design, 3D Viewer, Animations, Cross-browser compatibility  
**Checklist:** See [Pre-Release Checklist](file:///c:/Users/Albin/OneDrive/Desktop/WA/Clement_Co/docs/checklists/pre_release_checklist.md)

**Key Areas:**
- Visual consistency across browsers
- 3D watch viewer functionality
- Animation smoothness
- Form validation feedback
- Mobile responsiveness

**Owner:** QA Lead / Design Lead
