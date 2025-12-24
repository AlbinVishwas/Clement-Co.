--- /docs/checklists/checklist_accessibility.md ---
# Accessibility Compliance Checklist

**Project:** Clement & Co. Website
**Standard:** WCAG 2.1 Level AA
**Document Version:** 1.0
**Last Updated:** December 11, 2025

---

## Overview

This checklist ensures the Clement & Co. website meets WCAG 2.1 Level AA accessibility standards. All items must pass before production deployment. Accessibility is not optional—it's a legal requirement and moral imperative.

**Testing Tools:**
- axe DevTools (browser extension)
- WAVE (browser extension)
- Lighthouse Accessibility audit
- NVDA or VoiceOver (screen readers)
- Keyboard only (no mouse)

---

## 1. Perceivable

### 1.1 Text Alternatives (WCAG 1.1)

#### 1.1.1 Non-text Content (Level A)

**Acceptance Criteria:**
- [ ] All images have alt attributes
- [ ] Alt text descriptive and meaningful (not "image" or filename)
- [ ] Decorative images use empty alt (alt="") or CSS backgrounds
- [ ] Product images describe watch appearance
- [ ] Icons have accessible labels (aria-label or visually-hidden text)
- [ ] Logo has alt text: "Clement & Co."
- [ ] Form inputs have associated labels

**Testing Instructions:**
1. Use WAVE to identify all images
2. Review each alt attribute for descriptiveness
3. Verify decorative images have alt=""
4. Check icons have aria-label or title
5. Inspect form inputs for label associations
6. Use screen reader to verify image announcements

**Pass/Fail Conditions:**
- **PASS:** All images have appropriate alt text, forms labeled
- **FAIL:** Missing alt attributes, unhelpful alt text ("image123.jpg"), unlabeled forms
- **CRITICAL:** Alt text is mandatory for all content images

**Expected Artifacts:**
- Alt text audit spreadsheet
- Screen reader test video
- WAVE scan results

---

### 1.2 Time-based Media (WCAG 1.2)

#### 1.2.1 Audio-only and Video-only (Level A)

**Acceptance Criteria:**
- [ ] If hero video has audio, transcript provided
- [ ] If audio-only content present, transcript provided
- [ ] If video-only content, audio description or transcript provided

**Testing Instructions:**
1. Identify all video/audio content on site
2. Verify transcripts or captions provided
3. Test captions for accuracy

**Pass/Fail Conditions:**
- **PASS:** All media has appropriate alternatives
- **FAIL:** Media without transcripts or captions
- **CRITICAL:** If media has audio, captions/transcripts mandatory

**Expected Artifacts:**
- Media content inventory
- Transcript/caption verification

**Notes:**
- MVP may not include video/audio content
- Mark as N/A if no time-based media present

---

### 1.3 Adaptable (WCAG 1.3)

#### 1.3.1 Info and Relationships (Level A)

**Acceptance Criteria:**
- [ ] Semantic HTML used throughout (<header>, <nav>, <main>, <article>, <footer>)
- [ ] Headings used for structure (h1-h6), not just styling
- [ ] Single h1 per page
- [ ] Logical heading hierarchy (no skipped levels)
- [ ] Lists use <ul>, <ol>, <dl> elements
- [ ] Tables use <th> for headers (if tables present)
- [ ] Form inputs associated with <label> elements
- [ ] ARIA landmarks used where appropriate

**Testing Instructions:**
1. View page source to verify semantic HTML
2. Use HeadingsMap extension to verify heading structure
3. Check for single h1 per page
4. Verify no skipped heading levels (h2 → h4 without h3)
5. Inspect lists using correct HTML elements
6. Use axe DevTools to check semantic structure
7. Test with screen reader to verify structure announced

**Pass/Fail Conditions:**
- **PASS:** Semantic HTML throughout, proper heading hierarchy
- **FAIL:** Divs instead of semantic elements, multiple h1s, skipped headings
- **CRITICAL:** Semantic HTML and heading hierarchy are mandatory

**Expected Artifacts:**
- Heading structure report
- Semantic HTML review
- axe DevTools scan results

#### 1.3.2 Meaningful Sequence (Level A)

**Acceptance Criteria:**
- [ ] Content order in DOM matches visual presentation
- [ ] CSS positioning doesn't break logical reading order
- [ ] Screen reader reads content in meaningful sequence
- [ ] Tab order follows logical flow

**Testing Instructions:**
1. Disable CSS and verify content order makes sense
2. Use screen reader to navigate page
3. Tab through interactive elements to verify order
4. Check for CSS absolute positioning that disrupts order

**Pass/Fail Conditions:**
- **PASS:** Logical reading and tab order maintained
- **FAIL:** DOM order doesn't match visual, illogical tab order
- **CRITICAL:** Reading order must be logical

**Expected Artifacts:**
- Screen reader navigation video
- Tab order documentation

#### 1.3.3 Sensory Characteristics (Level A)

**Acceptance Criteria:**
- [ ] Instructions don't rely solely on shape, size, location, or sound
- [ ] "Click the round button" → "Click the Submit button"
- [ ] "See below" → "See Product Specifications section"
- [ ] Color not the only means of conveying information

**Testing Instructions:**
1. Review all instructional text
2. Verify instructions include text labels, not just visual cues
3. Check that color-coded information has text alternatives

**Pass/Fail Conditions:**
- **PASS:** Instructions include text descriptions, not just visual cues
- **FAIL:** Instructions rely on "click the green button" or "see top right"
- **CRITICAL:** Instructions must be perceivable without visual cues

**Expected Artifacts:**
- Content review report

#### 1.3.4 Orientation (Level AA)

**Acceptance Criteria:**
- [ ] Content not restricted to single orientation (portrait or landscape)
- [ ] Site functions in both orientations on mobile devices
- [ ] No orientation lock unless essential

**Testing Instructions:**
1. Test site on mobile device in portrait
2. Rotate to landscape and verify full functionality
3. Verify no orientation lock messages

**Pass/Fail Conditions:**
- **PASS:** Functions in both orientations
- **FAIL:** Locked to single orientation
- **CRITICAL:** Must support both orientations

**Expected Artifacts:**
- Mobile orientation test video

---

### 1.4 Distinguishable (WCAG 1.4)

#### 1.4.1 Use of Color (Level A)

**Acceptance Criteria:**
- [ ] Color not the only means of conveying information
- [ ] Links distinguishable from surrounding text (underline or other indicator)
- [ ] Form validation errors have icons or text, not just red color
- [ ] Charts/graphs use patterns in addition to colors

**Testing Instructions:**
1. Use grayscale browser extension or print preview
2. Verify information still conveyed without color
3. Check link visibility without color
4. Review form error states for non-color indicators

**Pass/Fail Conditions:**
- **PASS:** Information conveyed without relying on color alone
- **FAIL:** Color is only indicator (red text with no icon/label)
- **CRITICAL:** Cannot rely on color alone

**Expected Artifacts:**
- Grayscale test screenshots
- Form error state review

#### 1.4.3 Contrast (Minimum) (Level AA)

**Acceptance Criteria:**
- [ ] Normal text (<18px): contrast ratio ≥ 4.5:1
- [ ] Large text (≥18px or ≥14px bold): contrast ratio ≥ 3:1
- [ ] All text meets minimum contrast requirements
- [ ] Placeholders meet contrast requirements (if visible)
- [ ] Icon colors meet contrast requirements against background

**Testing Instructions:**
1. Use WebAIM Contrast Checker or similar tool
2. Test all text colors against their backgrounds
3. Verify body text meets 4.5:1
4. Verify headings and large text meet 3:1 minimum (should aim for 4.5:1)
5. Test placeholder text contrast
6. Check icon colors
7. Use axe DevTools automated contrast check

**Pass/Fail Conditions:**
- **PASS:** All text meets minimum contrast ratios
- **FAIL:** Any text below 4.5:1 (normal) or 3:1 (large)
- **CRITICAL:** Contrast compliance is mandatory

**Expected Artifacts:**
- Contrast ratio report for all text colors
- axe DevTools contrast scan results

**Example Tests:**
- White (#FFFFFF) on Navy (#0A1628) = 15.5:1 ✓
- Light Gray (#CCCCCC) on White (#FFFFFF) = 1.6:1 ✗
- Gold (#C9A961) on White (#FFFFFF) = 3.8:1 (OK for large text, fails for normal)

#### 1.4.4 Resize Text (Level AA)

**Acceptance Criteria:**
- [ ] Text can be resized to 200% without loss of content or functionality
- [ ] No horizontal scrolling when text zoomed to 200%
- [ ] Layout doesn't break at 200% zoom
- [ ] All content remains readable and usable

**Testing Instructions:**
1. Set browser zoom to 200%
2. Navigate through all pages
3. Verify no horizontal scrolling
4. Check all text remains readable
5. Test all interactive elements still functional
6. Verify no overlapping content

**Pass/Fail Conditions:**
- **PASS:** Site fully functional at 200% zoom
- **FAIL:** Horizontal scroll, broken layout, overlapping content
- **CRITICAL:** Must support 200% zoom

**Expected Artifacts:**
- 200% zoom test screenshots
- Functionality verification at 200%

#### 1.4.5 Images of Text (Level AA)

**Acceptance Criteria:**
- [ ] Text rendered as text, not images (except logos)
- [ ] No decorative text images where real text could be used
- [ ] Logo acceptable as image
- [ ] If text images necessary, high resolution provided

**Testing Instructions:**
1. Inspect all text to verify it's actual HTML text, not images
2. Verify logo is the only text image (acceptable exception)
3. Check for any decorative text rendered as images

**Pass/Fail Conditions:**
- **PASS:** All text is real text except logo
- **FAIL:** Headlines or body text rendered as images
- **CRITICAL:** Text must be real HTML text

**Expected Artifacts:**
- Text rendering audit

#### 1.4.10 Reflow (Level AA)

**Acceptance Criteria:**
- [ ] Content reflows to single column at 320px width
- [ ] No horizontal scrolling at 320px (zoomed 400%)
- [ ] No loss of information or functionality
- [ ] Two-dimensional content (maps, diagrams) exempt

**Testing Instructions:**
1. Resize browser to 1280px width
2. Zoom to 400% (equivalent to 320px)
3. Verify no horizontal scrolling
4. Check all content visible and functional
5. Test on actual 320px width device if possible

**Pass/Fail Conditions:**
- **PASS:** Content reflows, no horizontal scroll, fully functional
- **FAIL:** Horizontal scrolling required, content cut off
- **CRITICAL:** Must support reflow at 320px

**Expected Artifacts:**
- 320px width test screenshots
- Reflow functionality verification

#### 1.4.11 Non-text Contrast (Level AA)

**Acceptance Criteria:**
- [ ] UI components (buttons, form inputs) have 3:1 contrast against adjacent colors
- [ ] Graphical objects (icons) have 3:1 contrast
- [ ] Focus indicators have 3:1 contrast
- [ ] Active/inactive state changes have 3:1 contrast difference

**Testing Instructions:**
1. Test button border/background contrast
2. Test form input borders
3. Test icon colors against backgrounds
4. Verify focus indicator contrast
5. Check hover and active state contrasts

**Pass/Fail Conditions:**
- **PASS:** All UI components meet 3:1 contrast
- **FAIL:** UI components below 3:1 contrast
- **CRITICAL:** UI contrast is mandatory

**Expected Artifacts:**
- UI component contrast report
- Focus indicator contrast measurements

---

## 2. Operable

### 2.1 Keyboard Accessible (WCAG 2.1)

#### 2.1.1 Keyboard (Level A)

**Acceptance Criteria:**
- [ ] All functionality available via keyboard
- [ ] No keyboard traps (user can navigate away from all elements)
- [ ] Tab key navigates through all interactive elements
- [ ] Enter/Space activates buttons and links
- [ ] Arrow keys work where appropriate (menus, sliders)
- [ ] Escape key closes modals/menus

**Testing Instructions:**
1. Disconnect mouse and navigate entire site with keyboard
2. Tab through all interactive elements
3. Press Enter/Space on buttons and links to activate
4. Test navigation menus with keyboard
5. Open and close mobile menu with keyboard
6. Verify no elements trap keyboard focus
7. Test form submission with keyboard

**Pass/Fail Conditions:**
- **PASS:** Complete keyboard navigation, no traps, all functions accessible
- **FAIL:** Elements unreachable, keyboard traps, functions require mouse
- **CRITICAL:** Full keyboard accessibility is mandatory

**Expected Artifacts:**
- Keyboard navigation test video
- Keyboard trap testing report

#### 2.1.2 No Keyboard Trap (Level A)

**Acceptance Criteria:**
- [ ] User can Tab away from all focusable elements
- [ ] Modals can be closed with Escape key
- [ ] No infinite loops in tab order
- [ ] Focus can always move to next/previous element

**Testing Instructions:**
1. Tab to each interactive element
2. Verify can Tab away to next element
3. Open modal and verify Escape closes it
4. Test for infinite tab loops

**Pass/Fail Conditions:**
- **PASS:** No keyboard traps anywhere on site
- **FAIL:** Focus stuck on element, cannot escape modal
- **CRITICAL:** Keyboard traps are accessibility blockers

**Expected Artifacts:**
- Keyboard trap test results

#### 2.1.4 Character Key Shortcuts (Level A)

**Acceptance Criteria:**
- [ ] If single-character keyboard shortcuts exist, they can be turned off
- [ ] Or shortcuts only work when component has focus
- [ ] Or shortcuts can be remapped

**Testing Instructions:**
1. Identify any single-character shortcuts
2. Test if they can be disabled
3. Verify they only work when appropriate element focused

**Pass/Fail Conditions:**
- **PASS:** Shortcuts configurable or contextual
- **FAIL:** Global shortcuts that cannot be disabled
- **CRITICAL:** If single-char shortcuts exist, must be manageable

**Expected Artifacts:**
- Shortcut inventory and testing

**Notes:**
- MVP likely has no keyboard shortcuts
- Mark as N/A if none present

### 2.2 Enough Time (WCAG 2.2)

#### 2.2.1 Timing Adjustable (Level A)

**Acceptance Criteria:**
- [ ] If time limits exist, user can turn off, adjust, or extend
- [ ] No automatic timeouts without warning
- [ ] Sessions don't expire without warning

**Testing Instructions:**
1. Identify any timed interactions
2. Verify user can control timing
3. Test session timeout warnings

**Pass/Fail Conditions:**
- **PASS:** No time limits or user can control them
- **FAIL:** Automatic timeouts without control
- **CRITICAL:** Users must have time control

**Expected Artifacts:**
- Timeout testing report

**Notes:**
- MVP likely has no timeouts
- Mark as N/A if none present

#### 2.2.2 Pause, Stop, Hide (Level A)

**Acceptance Criteria:**
- [ ] Auto-playing content (carousels, animations) can be paused
- [ ] Blinking/moving content can be stopped
- [ ] User control over auto-updating content

**Testing Instructions:**
1. Identify auto-playing content (hero video, carousels)
2. Verify pause/play controls present
3. Test controls functionality

**Pass/Fail Conditions:**
- **PASS:** User can control auto-playing content
- **FAIL:** Auto-play without controls
- **CRITICAL:** Auto-play must be controllable

**Expected Artifacts:**
- Auto-play content inventory
- Control functionality testing

### 2.3 Seizures and Physical Reactions (WCAG 2.3)

#### 2.3.1 Three Flashes or Below Threshold (Level A)

**Acceptance Criteria:**
- [ ] No content flashes more than 3 times per second
- [ ] Animations avoid rapid flashing
- [ ] No strobing effects

**Testing Instructions:**
1. Review all animations for flashing
2. Count flashes per second if any present
3. Verify no strobing effects

**Pass/Fail Conditions:**
- **PASS:** No flashing content or below 3Hz
- **FAIL:** Flashing exceeds 3Hz
- **CRITICAL:** Flashing is dangerous and must be avoided

**Expected Artifacts:**
- Animation review report

**Notes:**
- Luxury watch site unlikely to have flashing content
- Document all animations as seizure-safe

### 2.4 Navigable (WCAG 2.4)

#### 2.4.1 Bypass Blocks (Level A)

**Acceptance Criteria:**
- [ ] "Skip to main content" link provided
- [ ] Link appears on keyboard focus (can be visually hidden initially)
- [ ] Link jumps to main content area
- [ ] ARIA landmarks provide navigation (header, nav, main, footer)

**Testing Instructions:**
1. Tab from top of page
2. Verify first focusable element is "Skip to main content"
3. Activate link and verify focus moves to main content
4. Use screen reader to verify landmark navigation

**Pass/Fail Conditions:**
- **PASS:** Skip link present and functional, landmarks defined
- **FAIL:** No skip link, link non-functional, no landmarks
- **CRITICAL:** Skip link is mandatory for keyboard users

**Expected Artifacts:**
- Skip link test video
- Landmark navigation verification

#### 2.4.2 Page Titled (Level A)

**Acceptance Criteria:**
- [ ] Every page has unique, descriptive <title>
- [ ] Title describes page purpose or content
- [ ] Title format consistent: "Page Name | Collection | Clement & Co."
- [ ] Title not generic ("Untitled" or "Home Page")

**Testing Instructions:**
1. Navigate to each page
2. Check browser tab for title
3. Verify title unique and descriptive
4. Review title format consistency

**Pass/Fail Conditions:**
- **PASS:** All pages have unique, descriptive titles
- **FAIL:** Missing titles, duplicate titles, generic titles
- **CRITICAL:** Page titles are mandatory

**Expected Artifacts:**
- Page title inventory
- Title format verification

#### 2.4.3 Focus Order (Level A)

**Acceptance Criteria:**
- [ ] Tab order follows logical reading order
- [ ] Focus moves through page in meaningful sequence
- [ ] No unexpected focus jumps
- [ ] Modal focus trapped within modal when open

**Testing Instructions:**
1. Tab through entire page
2. Verify order matches visual layout (top to bottom, left to right)
3. Open modal and verify focus stays within modal
4. Close modal and verify focus returns to trigger element

**Pass/Fail Conditions:**
- **PASS:** Logical tab order, proper modal focus management
- **FAIL:** Illogical tab order, focus jumps unexpectedly
- **CRITICAL:** Focus order must be logical

**Expected Artifacts:**
- Tab order documentation
- Focus order test video

#### 2.4.4 Link Purpose (In Context) (Level A)

**Acceptance Criteria:**
- [ ] Link text describes destination or purpose
- [ ] No "click here" or "read more" without context
- [ ] Link text unique or context provides clarity
- [ ] Visually hidden text supplements ambiguous links if needed

**Testing Instructions:**
1. Review all links on site
2. Verify link text is descriptive
3. Test with screen reader (links list view)
4. Check for context clues around ambiguous links

**Pass/Fail Conditions:**
- **PASS:** All links descriptive or have clear context
- **FAIL:** "Click here", "read more" without context
- **CRITICAL:** Link purpose must be clear

**Expected Artifacts:**
- Link audit spreadsheet
- Screen reader links list screenshot

#### 2.4.5 Multiple Ways (Level AA)

**Acceptance Criteria:**
- [ ] Multiple ways to find pages (navigation menu, search, sitemap)
- [ ] Main navigation consistent across pages
- [ ] Breadcrumbs provide alternative navigation (where applicable)
- [ ] Footer links provide additional navigation

**Testing Instructions:**
1. Verify main navigation present on all pages
2. Check for breadcrumbs on product/collection pages
3. Verify footer navigation present
4. Test if sitemap exists (optional but recommended)

**Pass/Fail Conditions:**
- **PASS:** Multiple navigation methods available
- **FAIL:** Only one way to navigate
- **CRITICAL:** Multiple navigation methods required

**Expected Artifacts:**
- Navigation methods inventory

#### 2.4.6 Headings and Labels (Level AA)

**Acceptance Criteria:**
- [ ] Headings describe topic or purpose
- [ ] Form labels clearly describe input purpose
- [ ] Section labels descriptive
- [ ] No empty headings or labels

**Testing Instructions:**
1. Review all headings for descriptiveness
2. Check all form labels
3. Verify labels accurately describe purpose
4. Use HeadingsMap to view heading structure

**Pass/Fail Conditions:**
- **PASS:** All headings and labels descriptive
- **FAIL:** Generic or missing headings/labels
- **CRITICAL:** Descriptive headings and labels required

**Expected Artifacts:**
- Headings audit
- Form labels review

#### 2.4.7 Focus Visible (Level AA)

**Acceptance Criteria:**
- [ ] Keyboard focus indicator visible on all focusable elements
- [ ] Focus indicator has sufficient contrast (3:1 minimum)
- [ ] Focus indicator style consistent throughout site
- [ ] Focus not hidden by other elements

**Testing Instructions:**
1. Tab through all interactive elements
2. Verify focus indicator visible on each element
3. Measure focus indicator contrast
4. Test focus visibility over different backgrounds
5. Verify focus not obscured by overlays

**Pass/Fail Conditions:**
- **PASS:** Focus visible on all elements, sufficient contrast
- **FAIL:** No focus indicator, poor contrast, hidden focus
- **CRITICAL:** Visible focus is mandatory

**Expected Artifacts:**
- Focus indicator screenshots
- Contrast measurements
- Focus visibility test video

### 2.5 Input Modalities (WCAG 2.5)

#### 2.5.1 Pointer Gestures (Level A)

**Acceptance Criteria:**
- [ ] All multi-point or path-based gestures have single-pointer alternative
- [ ] Pinch-to-zoom has +/- buttons
- [ ] Swipe gestures have button alternatives
- [ ] Drag-and-drop has click alternatives

**Testing Instructions:**
1. Identify gestures (3D viewer pinch/swipe, image gallery swipe)
2. Verify single-pointer alternatives exist
3. Test alternatives functional

**Pass/Fail Conditions:**
- **PASS:** All gestures have single-pointer alternatives
- **FAIL:** Multi-touch required with no alternative
- **CRITICAL:** Single-pointer alternatives mandatory

**Expected Artifacts:**
- Gesture inventory
- Alternative method testing

#### 2.5.2 Pointer Cancellation (Level A)

**Acceptance Criteria:**
- [ ] Functions execute on up-event (mouse up, touch end), not down-event
- [ ] User can abort action by moving pointer away before release
- [ ] Or down-event essential for function

**Testing Instructions:**
1. Click/touch button and hold
2. Move pointer away before release
3. Verify action not executed

**Pass/Fail Conditions:**
- **PASS:** Actions on up-event or abortable
- **FAIL:** Actions on down-event without ability to cancel
- **CRITICAL:** User must be able to cancel actions

**Expected Artifacts:**
- Pointer event testing report

#### 2.5.3 Label in Name (Level A)

**Acceptance Criteria:**
- [ ] Accessible name includes visible label text
- [ ] aria-label matches or includes visible text
- [ ] Speech recognition users can activate by saying visible label

**Testing Instructions:**
1. Review all buttons and links
2. Compare visible text with aria-label (if present)
3. Verify aria-label includes visible text

**Pass/Fail Conditions:**
- **PASS:** Accessible names match visible labels
- **FAIL:** aria-label completely different from visible text
- **CRITICAL:** Accessible name must include visible label

**Expected Artifacts:**
- Label matching audit

#### 2.5.4 Motion Actuation (Level A)

**Acceptance Criteria:**
- [ ] Functions triggered by device motion have UI alternative
- [ ] Shake, tilt, gestures have button equivalents
- [ ] Motion can be disabled

**Testing Instructions:**
1. Identify any motion-triggered functions
2. Verify UI alternatives exist
3. Test alternative methods

**Pass/Fail Conditions:**
- **PASS:** No motion-only functions or alternatives provided
- **FAIL:** Functions require device motion without alternative
- **CRITICAL:** Motion alternatives required

**Expected Artifacts:**
- Motion function inventory

**Notes:**
- Luxury watch site unlikely to use motion
- Mark as N/A if no motion actuation

---

## 3. Understandable

### 3.1 Readable (WCAG 3.1)

#### 3.1.1 Language of Page (Level A)

**Acceptance Criteria:**
- [ ] HTML lang attribute set on <html> tag
- [ ] Language code correct (e.g., lang="en", lang="en-US")

**Testing Instructions:**
1. View page source
2. Verify <html lang="en"> or similar
3. Use axe DevTools to check language attribute

**Pass/Fail Conditions:**
- **PASS:** lang attribute present and correct
- **FAIL:** Missing lang attribute or incorrect code
- **CRITICAL:** Language attribute is mandatory

**Expected Artifacts:**
- HTML lang attribute verification

#### 3.1.2 Language of Parts (Level AA)

**Acceptance Criteria:**
- [ ] If content includes foreign language phrases, lang attribute set on element
- [ ] Brand name exceptions acceptable (proper nouns)

**Testing Instructions:**
1. Identify any foreign language content
2. Verify lang attribute on containing element
3. Test screen reader pronunciation

**Pass/Fail Conditions:**
- **PASS:** Foreign language content marked up correctly
- **FAIL:** Foreign language without lang attribute
- **CRITICAL:** Required if foreign language present

**Expected Artifacts:**
- Foreign language content inventory

**Notes:**
- "Clement & Co." as brand name doesn't require lang attribute
- Mark as N/A if no foreign language content

### 3.2 Predictable (WCAG 3.2)

#### 3.2.1 On Focus (Level A)

**Acceptance Criteria:**
- [ ] Focusing on element doesn't trigger context change
- [ ] Focus doesn't auto-submit forms
- [ ] Focus doesn't open new windows
- [ ] User controls all context changes

**Testing Instructions:**
1. Tab through all interactive elements
2. Verify focusing doesn't trigger unexpected actions
3. Test form inputs don't auto-submit on focus

**Pass/Fail Conditions:**
- **PASS:** Focus doesn't trigger unexpected changes
- **FAIL:** Forms auto-submit, windows auto-open on focus
- **CRITICAL:** User must control context changes

**Expected Artifacts:**
- Focus behavior test results

#### 3.2.2 On Input (Level A)

**Acceptance Criteria:**
- [ ] Changing input values doesn't trigger unexpected context changes
- [ ] Forms don't auto-submit on input
- [ ] Dropdowns don't navigate on selection (unless warned)
- [ ] User explicitly triggers actions (button click)

**Testing Instructions:**
1. Fill out forms and verify no auto-submission
2. Test dropdowns don't auto-navigate
3. Verify changes require explicit user action

**Pass/Fail Conditions:**
- **PASS:** No unexpected context changes on input
- **FAIL:** Auto-submit, auto-navigate without warning
- **CRITICAL:** User must explicitly trigger actions

**Expected Artifacts:**
- Input behavior test results