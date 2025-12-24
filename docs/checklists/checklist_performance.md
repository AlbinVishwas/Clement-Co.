# Performance Checklist

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, performance targets, or testing procedures.

**Project:** Clement & Co. Website  
**Target:** Lighthouse Score >90  
**Document Version:** 1.0

---

## 1. Core Web Vitals

**Acceptance Criteria:**
- [ ] **LCP (Largest Contentful Paint):** < 2.5s
- [ ] **FID (First Input Delay):** < 100ms
- [ ] **CLS (Cumulative Layout Shift):** < 0.1
- [ ] **FCP (First Contentful Paint):** < 1.8s
- [ ] **TTFB (Time to First Byte):** < 0.8s

**Test Steps:**
1. Open Chrome DevTools > Lighthouse.
2. Select "Mobile" device.
3. Run audit on Homepage, Product Page, Collection Page.
4. Record scores.

**Pass/Fail Threshold:**
- **PASS:** All Core Web Vitals in "Green" zone.
- **FAIL:** Any metric in "Red" zone.

---

## 2. Asset Optimization

**Acceptance Criteria:**
- [ ] **Images:** All images served as WebP/AVIF.
- [ ] **Sizing:** `srcset` used for responsive images.
- [ ] **Lazy Loading:** `loading="lazy"` on below-fold images.
- [ ] **Video:** Hero video muted, autoplay, playsinline, < 5MB.
- [ ] **3D Models:** GLB files compressed (Draco), < 5MB per model.
- [ ] **Fonts:** WOFF2 format, subsetted, `font-display: swap`.

**Test Steps:**
1. Inspect Network tab.
2. Filter by Img/Media.
3. Check file types and sizes.
4. Verify lazy loading behavior on scroll.

---

## 3. Code Optimization

**Acceptance Criteria:**
- [ ] **Minification:** JS and CSS minified (Next.js default).
- [ ] **Tree Shaking:** Unused code removed.
- [ ] **Bundle Size:** Initial JS bundle < 200KB gzipped.
- [ ] **Third-Party Scripts:** Defer or lazy load (e.g., Analytics).

**Test Steps:**
1. Run `@next/bundle-analyzer`.
2. Check for large dependencies.
3. Verify script loading strategy in `<head>`.

---

## 4. Caching & CDN

**Acceptance Criteria:**
- [ ] **Static Assets:** Cache-Control `max-age=31536000, immutable`.
- [ ] **HTML/API:** Appropriate caching strategy (ISR or SWR).
- [ ] **CDN:** Served via Firebase Hosting global CDN.

**Test Steps:**
1. Check response headers in Network tab.
2. Verify `x-cache: HIT` (if applicable).

---

## 5. 3D Viewer Performance

**Acceptance Criteria:**
- [ ] **Frame Rate:** Consistent 60fps on desktop, 30fps+ on mobile.
- [ ] **Load Time:** Model loads < 2s on 4G.
- [ ] **Interaction:** Smooth rotation/zoom without jank.
- [ ] **Fallback:** 2D image displays immediately while 3D loads.

**Test Steps:**
1. Use Performance tab in DevTools.
2. Record interaction profile.
3. Check for long frames.

**Artifacts:**
- Lighthouse Report PDF
- Network Tab Screenshot
- Bundle Analysis Report
