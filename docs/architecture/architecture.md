# System Architecture

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, technology stack, or architectural decisions.

**Project:** Clement & Co. Website  
**Version:** 1.0

---

## 1. High-Level Overview

The Clement & Co. platform is a serverless web application built on the Firebase ecosystem. It features a statically generated (SSG) or server-side rendered (SSR) frontend using Next.js, hosted on Firebase Hosting, with data persistence in Cloud Firestore and business logic in Cloud Functions.

```mermaid
graph TD
    User["User Browser"]
    CDN["Firebase Hosting CDN"]
    Func["Cloud Functions"]
    DB[("Cloud Firestore")]
    Storage[("Cloud Storage")]
    
    User -->|"Request Page"| CDN
    CDN -->|"Serve Static Assets"| User
    User -->|"API Calls /api/*"| Func
    Func -->|"Read/Write"| DB
    Func -->|"Send Email"| Email["SMTP/SendGrid"]
    User -->|"Load Images/Models"| CDN
    CDN -->|"Fetch"| Storage
```

---

## 2. Core Components

### Frontend (Next.js)
- **Framework:** Next.js (React)
- **Rendering:** SSG for marketing pages (Home, Collections), ISR for Product Pages
- **Styling:** Tailwind CSS with Design Tokens
- **3D Viewer:** React Three Fiber (Three.js) for GLB model rendering

### Backend (Firebase)
- **Authentication:** Firebase Authentication (optional for MVP, ready for future enhancements)
- **Database:** Cloud Firestore (NoSQL)
- **API Layer:** Cloud Functions for Firebase (Node.js)
- **Storage:** Cloud Storage for Firebase (Product Images, 3D Models)

---

## 3. Data Model (Firestore)

### `products` Collection
- `id` (string): Unique SKU or slug
- `name` (string): Display name
- `collectionId` (string): Reference to collection
- `price` (number): USD value
- `specs` (map): Key-value pairs of technical specifications
- `images` (array): URLs to Cloud Storage
- `modelUrl` (string): URL to GLB file

### `leads` Collection
- `id` (auto): Unique identifier
- `name` (string)
- `email` (string)
- `message` (string)
- `productInterest` (string): Product ID or "General"
- `createdAt` (timestamp)
- `status` (string): "new", "contacted", "closed"

### `subscriptions` Collection
- `email` (string): Primary key
- `createdAt` (timestamp)
- `source` (string): "footer", "popup"

### `site_config` Collection
- `maintenanceMode` (boolean)
- `announcementBar` (map): `{ enabled: bool, text: string }`

---

## 4. Cloud Functions

### HTTP Triggers
- `POST /api/v1/leads`: Validates and creates a lead document in Cloud Firestore
- `POST /api/v1/subscribe`: Adds email to subscriptions collection
- `GET /api/v1/products`: Returns product list (optional, can use client SDK directly)

### Background Triggers
- `onCreate(leads/{leadId})`: Sends email notification to admin via Nodemailer/SendGrid
- `onCreate(subscriptions/{email})`: Syncs with email service provider (optional)

---

## 5. Environments

### Staging
- **Firebase Project:** `clement-co-staging`
- **Git Branch:** `develop`
- **URL:** `https://staging.clementandco.com` (or `firebaseapp.com`)

### Production
- **Firebase Project:** `clement-co-prod`
- **Git Branch:** `main`
- **URL:** `https://clementandco.com`
- **Protection:** Manual approval required for deployment
