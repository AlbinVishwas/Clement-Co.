# Pre-Release Checklist

> **Refinement Note**  
> This document was refined for clarity and consistency.  
> No changes were made to scope, acceptance criteria, or release procedures.

**Project:** Clement & Co. Website  
**Target:** Production Launch  
**Document Version:** 1.0

---

## 1. Functionality

- [ ] **Forms:** Test Lead Capture and Newsletter forms (submit & verify in Firestore).
- [ ] **Navigation:** Click every link in Header, Footer, and Mobile Menu.
- [ ] **3D Viewer:** Verify load and interaction on Desktop and Mobile.
- [ ] **Product Data:** Verify all 8 products display correct info (Price, Specs).
- [ ] **404 Page:** Verify custom 404 page works.

## 2. Content

- [ ] **Proofreading:** Spell check all pages.
- [ ] **Legal:** Privacy Policy and Terms links work (even if placeholder).
- [ ] **Images:** No broken images, alt text present.
- [ ] **Favicon:** Correct favicon displays in browser tab.
- [ ] **Metadata:** Title and Description correct for all pages.

## 3. SEO & Analytics

- [ ] **Robots.txt:** Allow indexing (remove `disallow` if set for staging).
- [ ] **Sitemap:** `sitemap.xml` generated and accessible.
- [ ] **Analytics:** GA4 tag firing.
- [ ] **Social:** OG Tags (Title, Description, Image) working (test with FB Debugger).

## 4. Performance & Security

- [ ] **Lighthouse:** Run final audit (Target > 90).
- [ ] **Console:** No errors in browser console.
- [ ] **Security Rules:** Firestore rules set to production mode (no public write).
- [ ] **Env Vars:** Production keys configured in Firebase Hosting.

## 5. Backup

- [ ] **Code:** All code committed and pushed to `main`.
- [ ] **Data:** Export Firestore data (if critical data exists).

**Pass/Fail Threshold:**
- **PASS:** All items checked.
- **FAIL:** Any critical functionality or content error.

**Sign-off:**
- **Frontend:** __________________
- **Backend:** __________________
- **Product:** __________________
