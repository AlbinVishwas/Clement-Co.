# Deployment Guide

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, deployment procedures, or platform decisions.

**Platform:** Firebase Hosting & Cloud Functions

---

## 1. Configuration Files

### .firebaserc
Maps build targets to Firebase projects.

```json
{
  "projects": {
    "default": "clement-co-staging",
    "staging": "clement-co-staging",
    "production": "clement-co-prod"
  }
}
```

### firebase.json
Configures hosting behavior and Cloud Functions.

```json
{
  "hosting": {
    "public": "out",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      { "source": "/api/**", "function": "api" },
      { "source": "**", "destination": "/index.html" }
    ]
  },
  "functions": {
    "source": "functions",
    "predeploy": ["npm --prefix \"$RESOURCE_DIR\" run build"]
  }
}
```

---

## 2. Deployment Commands

### Deploy to Staging
```bash
firebase use staging
npm run build
firebase deploy
```

### Deploy to Production
```bash
firebase use production
npm run build
firebase deploy
```

### Deploy Preview (Pull Request)
Create a preview channel for testing:
```bash
firebase hosting:channel:deploy preview_name
```

---

## 3. Firestore Indexes

When a query requires an index, Firebase provides a link in the error log.

**Option 1:** Click the link to create the index in Firebase Console.

**Option 2:** Add to `firestore.indexes.json`:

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

Deploy indexes:
```bash
firebase deploy --only firestore:indexes
```

---

## 4. Rollback Procedure

If a deployment introduces errors:

**Option 1:** Firebase Console
1. Navigate to Firebase Console > Hosting
2. Locate previous release
3. Click "Rollback"

**Option 2:** Firebase CLI
```bash
firebase hosting:channel:deploy production --version <version-id>
```

---

## 5. Deployment Checklist

Before deploying to Production:

- [ ] Test in Staging environment
- [ ] Verify all environment variables are configured
- [ ] Confirm Firestore indexes are deployed
- [ ] Review Firestore security rules
- [ ] Test all Cloud Functions
- [ ] Verify build completes without errors
- [ ] Check Lighthouse scores meet targets
