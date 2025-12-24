--- /docs/checklists/checklist_product_page.md ---
# Product Page Acceptance Checklist

**Project:** Clement & Co. Website
**Page:** Product Detail Page (/collections/[collection]/[product])
**Document Version:** 1.0
**Last Updated:** December 11, 2025

---

## Overview

This checklist provides comprehensive acceptance criteria for product detail pages. Each of the eight watches must be tested against these criteria. All critical items must pass before deployment.

**Test Coverage:** Verify functionality with at least 3 different products (one from each major collection).

---

## 1. Product Data Display

### 1.1 Core Product Information

**Acceptance Criteria:**
- [ ] Product name displays prominently (h1 heading)
- [ ] Collection name displays and links to collection page
- [ ] Product tagline or description displays below name
- [ ] Price displays in correct format (currency symbol, proper formatting)
- [ ] Availability status displays (Available / Limited Edition / Sold Out)
- [ ] Product reference number displays
- [ ] All data pulls correctly from Firestore database
- [ ] No hardcoded product data in frontend code

**Testing Instructions:**
1. Navigate to 3 different product pages
2. Verify product name matches Firestore data
3. Click collection name and verify navigation to collection page
4. Verify price displays with correct currency symbol
5. Check Firestore for each product and verify all fields display correctly
6. Verify reference number matches Firestore document

**Pass/Fail Conditions:**
- **PASS:** All product data accurate and displays correctly from database
- **FAIL:** Missing data, incorrect data, hardcoded values
- **CRITICAL:** Product name, price, and collection must display correctly

**Expected Artifacts:**
- Product data verification matrix (3+ products)
- Firestore query screenshots
- Data accuracy report

**Notes:**
- Currency format should match: $XX,XXX (e.g., $12,500)
- Reference numbers should follow format: CL-XXXX-XX

---

### 1.2 Detailed Specifications

**Acceptance Criteria:**
- [ ] Specifications section displays all technical details
- [ ] Movement type displayed (e.g., "Swiss Automatic Caliber 3000")
- [ ] Case material displayed (e.g., "316L Stainless Steel")
- [ ] Case diameter displayed with units (e.g., "42mm")
- [ ] Water resistance displayed (e.g., "100 meters / 330 feet")
- [ ] Crystal type displayed (e.g., "Sapphire Crystal with AR Coating")
- [ ] Strap/bracelet material displayed
- [ ] Power reserve displayed (if automatic)
- [ ] All specifications formatted consistently across products

**Testing Instructions:**
1. Verify specifications section present on all product pages
2. Check each specification field for completeness
3. Compare specifications across 3 products for formatting consistency
4. Verify technical terminology correct (e.g., "caliber" not "calibre" unless brand-specific)
5. Check units display correctly (mm, meters, hours)
6. Verify specifications match Firestore database

**Pass/Fail Conditions:**
- **PASS:** All specifications complete, accurate, and consistently formatted
- **FAIL:** Missing specifications, inconsistent formatting, incorrect data
- **CRITICAL:** Core specifications (movement, case size, material) mandatory

**Expected Artifacts:**
- Specifications verification document
- Formatting consistency report
- Database comparison screenshots

---

## 2. Product Imagery

### 2.1 Image Gallery

**Acceptance Criteria:**
- [ ] Minimum 5 high-resolution images per product
- [ ] Images display in thumbnail gallery below main image
- [ ] Clicking thumbnail changes main image without page reload
- [ ] Main image displays at optimal size (min 800px width)
- [ ] Images optimized for web (WebP format with JPEG fallback)
- [ ] Alt text provided for each image describing what is shown
- [ ] No layout shift during image loading (aspect ratio preserved)
- [ ] Images zoomable on click or hover (if specified in design)

**Testing Instructions:**
1. Count images in gallery for each product (minimum 5)
2. Click each thumbnail and verify main image updates
3. Inspect image format in Network tab (should see WebP served to supported browsers)
4. Right-click images to verify alt text present and descriptive
5. Measure layout shift during image load (use Lighthouse CLS metric)
6. Test zoom functionality (click or hover depending on implementation)
7. Verify images load within 2 seconds on 3G connection

**Pass/Fail Conditions:**
- **PASS:** Gallery functional, images optimized, alt text present, no layout shift
- **FAIL:** Fewer than 5 images, missing alt text, large unoptimized images, layout shift
- **CRITICAL:** Gallery must function correctly with proper alt text

**Expected Artifacts:**
- Image gallery test video
- Image optimization report (formats, sizes)
- Layout shift measurement (CLS score)
- Alt text audit document

**Notes:**
- WebP images should be 30-50% smaller than equivalent JPEG
- Each image should be <200KB after optimization


### 2.2 Image Quality and Content

**Acceptance Criteria:**
- [ ] Images professionally shot with consistent lighting
- [ ] Multiple angles shown (front, side, back, detail shots)
- [ ] Detail shots highlight unique features (dial, case back, crown, strap)
- [ ] Images show watch at consistent scale across products
- [ ] Background clean and non-distracting (white or subtle)
- [ ] Images showcase luxury quality and craftsmanship
- [ ] Lifestyle or wrist shot included (if available)

**Testing Instructions:**
1. Review all images for each product
2. Verify professional quality (sharp, well-lit, color-accurate)
3. Count angle variety (should include at least 3 different angles)
4. Check for detail shots highlighting craftsmanship
5. Compare image style consistency across multiple products
6. Verify brand aesthetic maintained in all imagery

**Pass/Fail Conditions:**
- **PASS:** Professional quality images, variety of angles, consistent style
- **FAIL:** Low-quality images, single angle only, inconsistent styling
- **CRITICAL:** Images must be professional quality and showcase product details

**Expected Artifacts:**
- Image quality review document
- Product photography inventory
- Brand stakeholder approval


## 3. 3D Watch Viewer (If Implemented)

### 3.1 Viewer Functionality

**Acceptance Criteria:**
- [ ] 3D viewer loads without errors
- [ ] Watch model displays at appropriate size and position
- [ ] Model rotatable using mouse drag or touch swipe
- [ ] Zoom in/out functional using scroll or pinch
- [ ] Reset button returns model to default view
- [ ] Loading indicator displays while model loads
- [ ] Viewer works in Chrome, Safari, Firefox, Edge
- [ ] Fallback to 2D images if 3D unsupported or fails to load

**Testing Instructions:**
1. Navigate to product page and verify 3D viewer loads
2. Drag with mouse to rotate model 360 degrees
3. Use scroll wheel or buttons to zoom in/out
4. Click reset button and verify return to default position
5. Test on touch device with swipe and pinch gestures
6. Test in each target browser
7. Disable WebGL in browser to verify fallback works
8. Monitor console for 3D-related errors

**Pass/Fail Conditions:**
- **PASS:** Viewer functional, smooth interactions, proper fallback
- **FAIL:** Viewer doesn't load, broken interactions, no fallback
- **CRITICAL:** Viewer must work in Chrome/Safari or fallback gracefully

**Expected Artifacts:**
- 3D viewer functionality test video
- Browser compatibility matrix
- Fallback verification screenshots
- Console error log review

**Notes:**
- 3D models should be <5MB each
- Target 60fps rotation performance
- Fallback should seamlessly display 2D images


### 3.2 Viewer Performance

**Acceptance Criteria:**
- [ ] 3D model loads within 3 seconds on standard broadband
- [ ] Rotation maintains 60fps on modern hardware
- [ ] No frame drops or stuttering during interaction
- [ ] Model optimized (polygon count appropriate for web)
- [ ] Textures compressed and optimized
- [ ] Memory usage remains stable (no memory leaks)
- [ ] Performance acceptable on mid-range devices

**Testing Instructions:**
1. Use Chrome DevTools Network tab to measure model load time
2. Record performance while rotating model (DevTools Performance tab)
3. Verify frame rate stays at or near 60fps in Performance recording
4. Check polygon count of model (should be <100K triangles)
5. Test on mid-range laptop or older device
6. Leave page open with viewer for 5 minutes and monitor memory
7. Test multiple products in sequence to verify no memory accumulation

**Pass/Fail Conditions:**
- **PASS:** Loads quickly, smooth 60fps, optimized models, stable memory
- **FAIL:** Slow loading (>5s), frame drops, high polygon count, memory leaks
- **CRITICAL:** Performance must not degrade user experience

**Expected Artifacts:**
- Performance recording analysis
- Frame rate chart
- Model optimization report (polygon count, texture sizes)
- Memory usage graph


## 4. Product Story and Heritage

### 4.1 Narrative Content

**Acceptance Criteria:**
- [ ] Product story section displays compelling narrative
- [ ] Story communicates craftsmanship, inspiration, or heritage
- [ ] Content length appropriate (200-400 words)
- [ ] Typography readable and brand-appropriate
- [ ] Content unique to each watch (not generic copy)
- [ ] Tone formal, refined, and evocative of luxury
- [ ] No spelling or grammatical errors

**Testing Instructions:**
1. Read product story for 3 different watches
2. Verify each story is unique and product-specific
3. Count word length to ensure appropriate depth
4. Check for spelling and grammar errors
5. Verify tone aligns with brand voice guidelines
6. Obtain stakeholder approval for copy

**Pass/Fail Conditions:**
- **PASS:** Compelling unique narratives, no errors, approved copy
- **FAIL:** Generic copy, spelling errors, unapproved content
- **CRITICAL:** Copy must be approved and error-free

**Expected Artifacts:**
- Copy review document
- Proofreading report
- Stakeholder approval sign-off


### 4.2 Features and Highlights

**Acceptance Criteria:**
- [ ] Key features listed in clear, scannable format
- [ ] Minimum 4-6 features highlighted per watch
- [ ] Features specific to watch (not generic)
- [ ] Icons or visual indicators used to enhance scannability (if in design)
- [ ] Features written in benefit-focused language
- [ ] Technical features explained in accessible way

**Testing Instructions:**
1. Verify features section present on all product pages
2. Count features listed (should be 4-6 minimum)
3. Review features for specificity (not "Quality Materials" but "316L Surgical Grade Stainless Steel")
4. Verify icons display correctly (if present)
5. Check that technical jargon is explained or accessible

**Pass/Fail Conditions:**
- **PASS:** Clear feature list, specific and benefit-focused
- **FAIL:** Missing features, too generic, overly technical without explanation
- **CRITICAL:** Features must clearly communicate value

**Expected Artifacts:**
- Features audit document
- Content review report


## 5. Call-to-Action (CTA)

### 5.1 Inquiry Form

**Acceptance Criteria:**
- [ ] "Inquire About This Watch" or similar CTA button prominently displayed
- [ ] Button styled consistently with primary button variant
- [ ] Clicking CTA opens inquiry form (modal or inline)
- [ ] Form pre-populates with product name
- [ ] Form includes fields: Name, Email, Phone (optional), Message
- [ ] Form validates all required fields before submission
- [ ] Form submits successfully to Firebase Cloud Function
- [ ] Submission stores in Firestore with product reference

**Testing Instructions:**
1. Click CTA button and verify form displays
2. Verify product name pre-populated in form or hidden field
3. Attempt to submit empty form and verify validation errors
4. Fill form with valid data and submit
5. Verify submission in Firestore leads collection
6. Check that productInterest field contains correct product ID
7. Verify success message displays after submission
8. Test error handling by submitting with network disabled

**Pass/Fail Conditions:**
- **PASS:** Form fully functional, data stored correctly in Firestore
- **FAIL:** Form doesn't submit, validation missing, data not stored
- **CRITICAL:** Form must successfully capture and store leads

**Expected Artifacts:**
- Form submission test results
- Firestore verification screenshots
- Validation test cases document

**Notes:**
- Lead document should include: name, email, phone, message, productInterest (product ID), timestamp, status: "new"


### 5.2 Secondary CTAs

**Acceptance Criteria:**
- [ ] "View Collection" link returns user to collection page
- [ ] "Contact Us" link navigates to contact page or opens contact form
- [ ] All CTAs keyboard accessible
- [ ] Clear visual hierarchy between primary and secondary CTAs
- [ ] Secondary CTAs styled appropriately (tertiary or text link style)

**Testing Instructions:**
1. Click "View Collection" and verify navigation to correct collection
2. Click "Contact Us" and verify navigation or form display
3. Use keyboard (Tab + Enter) to activate all CTAs
4. Verify visual distinction between primary CTA and secondary links
5. Check hover states on all interactive elements

**Pass/Fail Conditions:**
- **PASS:** All CTAs functional, clear hierarchy, keyboard accessible
- **FAIL:** Broken links, unclear hierarchy, keyboard navigation issues
- **CRITICAL:** All CTAs must function correctly

**Expected Artifacts:**
- CTA functionality test matrix
- Visual hierarchy verification screenshots


## 6. Navigation and Context

### 6.1 Breadcrumb Navigation

**Acceptance Criteria:**
- [ ] Breadcrumb displays: Home > Collections > [Collection Name] > [Product Name]
- [ ] Each breadcrumb segment (except current page) is clickable
- [ ] Clicking breadcrumb navigates to correct page
- [ ] Current page (product name) not clickable in breadcrumb
- [ ] Breadcrumb styled subtly, not competing with main content
- [ ] Breadcrumb includes structured data markup (BreadcrumbList schema)

**Testing Instructions:**
1. Verify breadcrumb displays at top of product page
2. Click each segment and verify navigation
3. Verify product name not clickable
4. Inspect HTML for BreadcrumbList structured data
5. Validate structured data using Google Rich Results Test
6. Verify breadcrumb styling consistent with design system

**Pass/Fail Conditions:**
- **PASS:** Breadcrumb functional, properly styled, structured data valid
- **FAIL:** Broken links, missing structured data, poor styling
- **CRITICAL:** Breadcrumb must function for navigation

**Expected Artifacts:**
- Breadcrumb navigation test results
- Structured data validation screenshot


### 6.2 Related Products

**Acceptance Criteria:**
- [ ] "You May Also Like" or similar section displays at page bottom
- [ ] Section displays 3-4 related watches from same or complementary collection
- [ ] Related product cards show image, name, price
- [ ] Clicking related product navigates to that product page
- [ ] Related products pulled dynamically from Firestore (not hardcoded)
- [ ] Algorithm prioritizes products from same collection

**Testing Instructions:**
1. Scroll to bottom of product page
2. Verify related products section displays
3. Count products shown (should be 3-4)
4. Verify each card displays image, name, price
5. Click each related product and verify navigation
6. Check multiple product pages to verify related products are dynamic
7. Verify products from same collection prioritized

**Pass/Fail Conditions:**
- **PASS:** Related products display, functional, dynamically generated
- **FAIL:** Section missing, hardcoded products, broken navigation
- **CRITICAL:** Related products must function and be dynamic

**Expected Artifacts:**
- Related products algorithm verification
- Navigation test results
- Dynamic generation confirmation


## 7. Performance

### 7.1 Load Performance

**Acceptance Criteria:**
- [ ] First Contentful Paint (FCP) < 1.8 seconds
- [ ] Largest Contentful Paint (LCP) < 3.0 seconds (accounting for images)
- [ ] Time to Interactive (TTI) < 4.0 seconds
- [ ] Total page weight < 4MB (including 3D model if present)
- [ ] Above-fold images load first (priority loading)
- [ ] Below-fold images lazy loaded
- [ ] Lighthouse Performance score > 85

**Testing Instructions:**
1. Run Lighthouse audit on 3 different product pages
2. Test with 3G throttling in Chrome DevTools
3. Verify Core Web Vitals metrics
4. Check Network tab for total page weight
5. Verify image loading priority (above-fold first)
6. Confirm lazy loading working for below-fold images
7. Test 3D model impact on load time

**Pass/Fail Conditions:**
- **PASS:** Metrics within targets, Lighthouse score > 85
- **FAIL:** Metrics exceed targets, Lighthouse score < 85
- **CRITICAL:** LCP < 3.5s mandatory, Lighthouse > 80 minimum acceptable

**Expected Artifacts:**
- Lighthouse reports (3 products)
- Core Web Vitals screenshots
- Load time analysis (with and without 3D viewer)

**Notes:**
- Product pages may be slightly slower than homepage due to 3D viewer
- Adjust targets if 3D viewer significantly impacts performance


### 7.2 Database Query Performance

**Acceptance Criteria:**
- [ ] Product data loaded from Firestore within 500ms
- [ ] Single Firestore query retrieves product (no multiple sequential queries)
- [ ] Related products query efficient (uses indexes)
- [ ] Loading states display while data fetching
- [ ] Cached product data reused when navigating between products
- [ ] No unnecessary re-fetching of static data

**Testing Instructions:**
1. Open Chrome DevTools Network tab
2. Filter for Firestore API calls
3. Measure time from request to response for product query
4. Verify single query for product data (not 3-5 separate queries)
5. Check query for related products uses indexes (check Firestore console)
6. Navigate between products and verify caching behavior
7. Monitor for unnecessary duplicate queries

**Pass/Fail Conditions:**
- **PASS:** Queries fast (<500ms), efficient, properly cached
- **FAIL:** Slow queries (>1s), multiple sequential queries, no caching
- **CRITICAL:** Queries must be efficient to ensure good UX

**Expected Artifacts:**
- Query performance report
- Network waterfall screenshots
- Caching behavior verification


## 8. Accessibility

### 8.1 Semantic Structure

**Acceptance Criteria:**
- [ ] Single h1 containing product name
- [ ] Logical heading hierarchy (h2 for sections, h3 for subsections)
- [ ] All images have descriptive alt text
- [ ] Form inputs have associated labels
- [ ] ARIA labels used where necessary (e.g., image gallery)
- [ ] Proper landmark roles (main, navigation, complementary)

**Testing Instructions:**
1. Use HeadingsMap extension to verify heading structure
2. Verify single h1 per page
3. Check all images for alt attributes with descriptive text
4. Inspect form inputs for label associations
5. Use axe DevTools to check ARIA usage
6. Verify landmark roles in HTML

**Pass/Fail Conditions:**
- **PASS:** Proper semantic structure, single h1, descriptive alt text
- **FAIL:** Multiple h1s, missing alt text, poor heading hierarchy
- **CRITICAL:** Alt text and heading structure mandatory

**Expected Artifacts:**
- Heading structure report
- Alt text audit
- axe DevTools scan results


### 8.2 Keyboard and Screen Reader

**Acceptance Criteria:**
- [ ] All interactive elements keyboard accessible
- [ ] Logical tab order through page content
- [ ] Focus indicators visible on all focusable elements
- [ ] Image gallery navigable with keyboard
- [ ] 3D viewer has keyboard controls (if present)
- [ ] Screen reader announces product information clearly
- [ ] Form fields announced correctly to screen readers

**Testing Instructions:**
1. Navigate entire page using keyboard only
2. Verify logical tab order (product info → gallery → specs → CTA → related)
3. Test image gallery with arrow keys (if implemented)
4. Test 3D viewer with keyboard (if applicable)
5. Use NVDA or VoiceOver to test screen reader experience
6. Verify product name, price, and specs announced clearly
7. Test form with screen reader

**Pass/Fail Conditions:**
- **PASS:** Full keyboard access, logical tab order, screen reader compatible
- **FAIL:** Keyboard traps, illogical tab order, screen reader issues
- **CRITICAL:** Complete keyboard navigation mandatory

**Expected Artifacts:**
- Keyboard navigation test video
- Screen reader test results
- Tab order documentation


## 9. Mobile Responsiveness

### 9.1 Mobile Layout

**Acceptance Criteria:**
- [ ] Product name and key info readable without zooming
- [ ] Image gallery functional on touch devices
- [ ] 3D viewer works with touch gestures (pinch, swipe)
- [ ] Specifications table responsive (stacks or scrolls appropriately)
- [ ] CTA buttons touch-friendly size (minimum 44x44px)
- [ ] No horizontal scrolling at 375px width
- [ ] Content readable and properly sized

**Testing Instructions:**
1. Test on physical iOS device (iPhone)
2. Test on physical Android device
3. Verify image gallery swipes smoothly
4. Test 3D viewer with pinch and swipe gestures
5. Check specifications table doesn't overflow
6. Measure touch target sizes (should be ≥44px)
7. Verify no horizontal scroll at narrow widths

**Pass/Fail Conditions:**
- **PASS:** Fully functional mobile experience, appropriate sizing
- **FAIL:** Broken interactions, tiny touch targets, horizontal scroll
- **CRITICAL:** Must be fully functional on mobile devices

**Expected Artifacts:**
- Mobile device testing report
- Touch target size measurements
- Mobile layout screenshots (multiple sizes)


### 9.2 Mobile Performance

**Acceptance Criteria:**
- [ ] Page loads within 5 seconds on 3G connection
- [ ] Interactions responsive (no lag when tapping)
- [ ] Smooth scrolling performance
- [ ] 3D viewer performs acceptably on mobile (30fps minimum)
- [ ] Images optimized for mobile (smaller versions served)
- [ ] Lighthouse mobile score > 75

**Testing Instructions:**
1. Test on mobile device with 3G throttling
2. Measure page load time
3. Test all interactions for responsiveness
4. Scroll through page and verify smooth performance
5. Test 3D viewer frame rate on mobile
6. Verify mobile-sized images served (check Network tab)
7. Run Lighthouse audit in mobile mode

**Pass/Fail Conditions:**
- **PASS:** Acceptable load time and performance on mobile
- **FAIL:** Slow loading (>7s), laggy interactions, poor Lighthouse score
- **CRITICAL:** Must load within 7 seconds and be usable

**Expected Artifacts:**
- Mobile performance report
- Lighthouse mobile audit
- Image size verification (mobile vs desktop)


## 10. SEO

### 10.1 On-Page SEO

**Acceptance Criteria:**
- [ ] Page title format: "[Product Name] | [Collection] | Clement & Co."
- [ ] Meta description compelling and includes product name (150-160 chars)
- [ ] Product structured data (JSON-LD) valid and complete
- [ ] Canonical URL set correctly
- [ ] Open Graph tags include product image
- [ ] Image alt text descriptive and includes product name
- [ ] URL structure clean: /collections/[collection]/[product-slug]

**Testing Instructions:**
1. Inspect page source for title and meta tags
2. Verify title follows correct format
3. Validate Product structured data with Google Rich Results Test
4. Check canonical URL matches actual page URL
5. Test social share preview (Facebook, Twitter)
6. Review image alt text for SEO value
7. Verify URL structure clean and descriptive

**Pass/Fail Conditions:**
- **PASS:** All SEO elements present, valid structured data, optimized
- **FAIL:** Missing meta tags, invalid structured data, poor URLs
- **CRITICAL:** Title, description, structured data, canonical URL mandatory

**Expected Artifacts:**
- SEO checklist completion report
- Structured data validation screenshots
- Social share preview screenshots


### 10.2 Product Schema

**Acceptance Criteria:**
- [ ] Product schema includes: name, image, description, brand, offers
- [ ] Offers section includes price and availability
- [ ] Brand set to "Clement & Co."
- [ ] Currency specified (USD)
- [ ] Product condition set to "NewCondition"
- [ ] Schema validates without errors in Google Rich Results Test

**Testing Instructions:**
1. View page source and locate Product schema (JSON-LD script)
2. Verify all required fields present
3. Copy schema and paste into Google Rich Results Test
4. Verify no errors or warnings
5. Check price matches displayed price
6. Verify availability matches product status

**Pass/Fail Conditions:**
- **PASS:** Complete schema, no validation errors
- **FAIL:** Missing required fields, validation errors
- **CRITICAL:** Valid Product schema is mandatory for SEO

**Expected Artifacts:**
- Schema markup example
- Google Rich Results Test screenshots
- Schema validation report


## 11. Data Integrity

### 11.1 Firestore Integration

**Acceptance Criteria:**
- [ ] Product data pulled from Firestore (not hardcoded)
- [ ] Product ID in URL matches Firestore document ID
- [ ] All fields in Firestore displayed on page
- [ ] Missing fields handled gracefully (doesn't break page)
- [ ] Data updates in Firestore reflect on page after refresh
- [ ] Error handling if product doesn't exist (404 page)

**Testing Instructions:**
1. Identify product ID in URL
2. Check Firestore console for corresponding document
3. Verify all document fields display on page
4. Update a field in Firestore and refresh page to verify change
5. Temporarily remove a field and verify page doesn't break
6. Navigate to non-existent product ID and verify 404 handling
7. Check console for any Firestore query errors

**Pass/Fail Conditions:**
- **PASS:** Data dynamic, all fields display, graceful error handling
- **FAIL:** Hardcoded data, missing fields break page, poor error handling
- **CRITICAL:** Data must be dynamic from Firestore

**Expected Artifacts:**
- Firestore integration verification document
- Error handling test results
- Dynamic data update demonstration


### 11.2 Form Data Storage

**Acceptance Criteria:**
- [ ] Inquiry form submissions create new document in leads collection
- [ ] Document includes all form fields
- [ ] Product reference (ID) stored with lead
- [ ] Timestamp auto-generated on submission
- [ ] Status field set to "new"
- [ ] Email format validated before storage
- [ ] No sensitive data logged to console

**Testing Instructions:**
1. Submit inquiry form from product page
2. Check Firestore leads collection for new document
3. Verify all fields present: name, email, phone, message, productInterest, createdAt, status
4. Verify productInterest contains correct product ID
5. Check timestamp is recent and properly formatted
6. Submit with invalid email and verify validation prevents storage
7. Check browser console to ensure no sensitive data logged

**Pass/Fail Conditions:**
- **PASS:** All data stored correctly with proper structure
- **FAIL:** Missing fields, no product reference, validation bypassed
- **CRITICAL:** Lead data must be complete and secure

**Expected Artifacts:**
- Firestore document structure example
- Form submission test matrix
- Data validation verification


## 12. Cross-Product Consistency

### 12.1 Template Consistency

**Acceptance Criteria:**
- [ ] All product pages use identical layout structure
- [ ] Section order consistent across all products
- [ ] Typography and spacing consistent
- [ ] Image gallery functions identically on all pages
- [ ] Form behavior consistent across all products
- [ ] Navigation and breadcrumbs consistent

**Testing Instructions:**
1. Navigate through 3-4 different product pages
2. Compare layout structure and section order
3. Verify typography sizes match across pages
4. Test image gallery on multiple products
5. Verify form behavior on different pages

**Pass/Fail Conditions:**
- **PASS:** Consistent user experience across all products
- **FAIL:** Different layouts, inconsistent behavior, visual discrepancies
- **CRITICAL:** Brand consistency is key for luxury experience

**Expected Artifacts:**
- Consistency review report
- UI comparison screenshots