# Post-Deploy Checklist

> **Refinement Note**  
> This document was refined for clarity and consistency.  
> No changes were made to scope, acceptance criteria, or deployment procedures.

**Project:** Clement & Co. Website  
**Status:** Live  
**Document Version:** 1.0

---

## 1. Immediate Verification (T+0 to T+1h)

- [ ] **Availability:** Site loads on production URL (https://clementandco.com).
- [ ] **SSL:** Padlock icon visible (HTTPS).
- [ ] **Critical Flows:**
  - [ ] Submit a test lead.
  - [ ] View a product page.
  - [ ] Interact with 3D viewer.
- [ ] **Analytics:** Verify "Real-time" users in GA4.

## 2. Secondary Verification (T+24h)

- [ ] **DNS Propagation:** Check global availability.
- [ ] **Error Logs:** Check Cloud Functions logs for exceptions.
- [ ] **Performance:** Run PageSpeed Insights on live URL.
- [ ] **Search Console:** Submit sitemap to Google Search Console.

## 3. Cleanup

- [ ] **Test Data:** Remove test leads from production Firestore (if policy allows).
- [ ] **Branches:** Tag release in Git, merge/close feature branches.

**Pass/Fail Threshold:**
- **PASS:** Site stable, no critical errors.
- **FAIL:** Site down, critical flows broken (Trigger Rollback).

**Rollback Procedure:**
1. Run `firebase hosting:channel:deploy production --version <previous-version-id>` OR
2. Revert Git commit and re-deploy via CI/CD.
