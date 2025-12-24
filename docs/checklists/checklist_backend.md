# Backend Implementation Checklist

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, acceptance criteria, or testing procedures.

**Project:** Clement & Co. Website  
**Tech Stack:** Firebase (Cloud Firestore, Cloud Functions, Firebase Hosting)  
**Document Version:** 1.1  
**Last Updated:** December 11, 2025

---

## 1. Cloud Firestore Database

### 1.1 Collections Structure

**Acceptance Criteria:**
- [ ] `products` collection created with correct schema
- [ ] `collections` collection created for categories
- [ ] `leads` collection created for form submissions
- [ ] `subscriptions` collection created for newsletters
- [ ] `site_config` collection created for global settings
- [ ] Indexes created for common queries

**Schema Validation:**
- Products: `id`, `name`, `price`, `collectionId`, `specs` (map), `images` (array), `slug`
- Leads: `name`, `email`, `phone`, `message`, `productInterest`, `createdAt`

**Cloud Firestore Rules Sample:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products are public read-only
    match /products/{productId} {
      allow read: if true;
      allow write: if false; // Admin only via Console/Admin SDK
    }
    
    // Leads are create-only for public
    match /leads/{leadId} {
      allow create: if request.resource.data.keys().hasAll(['name', 'email', 'message']);
      allow read, update, delete: if false;
    }
    
    // Default deny
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

**Index Examples (firestore.indexes.json):**
```json
{
  "indexes": [
    {
      "collectionGroup": "products",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "collectionId", "order": "ASCENDING" },
        { "fieldPath": "price", "order": "DESCENDING" }
      ]
    }
  ]
}
```

---

## 2. Cloud Functions

### 2.1 API Endpoints

**Acceptance Criteria:**
- [ ] `submitLead` (HTTP) — Validates and saves lead
- [ ] `subscribeNewsletter` (HTTP) — Handles subscription
- [ ] `getProducts` (HTTP) — Product retrieval (if not using client SDK)
- [ ] `sendLeadNotification` (Trigger) — On `leads` create, email admin

**Naming & Routing:**
- Region: `us-central1` (or closest to target audience)
- Node.js Version: 18 or 20
- URLs: `https://us-central1-clement-and-co.cloudfunctions.net/api/v1/...`

**Environment Variables:**
- Use `firebase functions:config:set`
- `gmail.user`, `gmail.pass` (for nodemailer)
- `admin.email` (for notifications)

**Emulator Instructions:**
- Run: `firebase emulators:start`
- Verify Cloud Functions logs in terminal
- Test HTTP functions via `http://localhost:5001/...`

---

## 3. Firebase Hosting

### 3.1 Configuration

**Acceptance Criteria:**
- [x] `firebase.json` configured for rewrites
- [ ] Custom domain connected (Production)
- [ ] SSL auto-provisioned
- [ ] Caching headers configured for static assets

**firebase.json Snippet:**
```json
{
  "hosting": {
    "public": "out",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "/api/**",
        "function": "api"
      },
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|webp)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

---

## 4. Security & Environment

### 4.1 Environment Variables

**Acceptance Criteria:**
- [ ] `.env.local` used for local dev secrets
- [ ] Firebase Config used for Production secrets
- [ ] No secrets committed to Git

**Handling:**
- Access in Next.js: `process.env.NEXT_PUBLIC_...`
- Access in Cloud Functions: `functions.config()...`

### 4.2 Security Rules

**Acceptance Criteria:**
- [ ] Cloud Firestore rules deployed
- [ ] Cloud Storage rules deployed (if using Storage)
- [ ] Rules tested in emulator

---

## 5. Deployment

### 5.1 Pipeline

**Acceptance Criteria:**
- [ ] `npm run build` passes
- [ ] `firebase deploy --only functions` succeeds
- [ ] `firebase deploy --only hosting` succeeds

**Commands:**
- Deploy Staging: `firebase deploy -P staging`
- Deploy Production: `firebase deploy -P production`

---

## 6. Verification

**Pass/Fail Conditions:**
- **PASS:** All functions return 200 OK, data persists in Cloud Firestore, Security Rules block unauthorized access
- **FAIL:** 500 errors, data missing, public write access to products

**Verification Artifacts:**
- Deployment logs
- Cloud Firestore screenshot showing data
- Curl command results for API tests