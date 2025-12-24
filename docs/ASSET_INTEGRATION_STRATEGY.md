# Asset Integration Strategy

**Project:** Clement & Co.  
**Version:** 1.0  
**Authority:** Senior Frontend Systems Architect  
**Date:** 2025-12-22

---

## A. Asset Integration Strategy

The visual language of Clement & Co. relies on "luxury restraint." Our asset strategy is not about filling space but about curating moments of high visual impact separated by intentional breathing room.

### 1. Homepage Strategy
The homepage serves as the brand's emotional anchor. It must not feel like a catalog.
- **Hero Section:** Uses a single **Product Hero** image (sourced from `assets/products`) to establish immediate authority. No sliders, no carousels. One powerful image that defines the brand's current focus.
- **Collection Previews:** Each collection (Regent, Vanguard, Astralis, Clement) is represented by a **Product Hero** image of a representative model. This ensures visual consistency with the main hero while distinguishing the series through the model's unique design language.
- **Storytelling:** Uses **Lifestyle** imagery to break the rhythm of product shots, providing context and aspiration.

### 2. Collection Page Strategy
Collection pages are immersive portals, not just grids.
- **Header:** Uses a **Product Macro** shot. This shift from the homepage's "Hero" usage signals a deeper level of engagement—inviting the user to inspect the craftsmanship and details that define the series.
- **Product Grid:** Exclusively uses **Tabletop** shots. This provides a clean, neutral, and comparable view of every model, essential for the shopping experience.
- **Atmosphere:** **Grain overlays** are used sparingly (2-4% opacity) on dark backgrounds to prevent digital sterility without distracting from the timepieces.

### 3. Product Detail Page (PDP) Strategy
The PDP is the "temple" of the watch.
- **Primary Visual:** The **Product Hero** image takes center stage, uncropped and unadorned.
- **Details:** **Macro** shots are paired with technical specifications. They are functional assets, proving the quality of materials (dial texture, case finishing).
- **Context:** **Lifestyle** images are placed lower in the page flow to validate the ownership experience after the technical validation is complete.

### 4. Performance & Loading
- **Eager Load:** Homepage Hero, Collection Page Header, PDP Primary Hero.
- **Lazy Load:** All grid images, lifestyle images below the fold, and footer assets.
- **Preload:** Fonts (`Stardom`, `Boska Variable`) to prevent layout shift (CLS).

---

## B. Asset → Section Mapping Table

| Asset Type | Source Folder | Page | Section | Priority | Responsive Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Brand** | | | | | |
| Primary Logo | `assets/brand/logo/primary logo.png` | Global | Header / Nav | Primary | Resize (maintain aspect) |
| Secondary Logo | `assets/brand/logo/secondary logo.png` | Global | Footer | Secondary | Resize (maintain aspect) |
| Favicon | `assets/brand/favicon` | Global | Browser Tab | Tertiary | N/A |
| **Backgrounds** | | | | | |
| Primary Dark | `assets/backgrounds/primary-dark background.png` | Global | Body Background | Tertiary | Cover (fixed) |
| Grain Overlay | `assets/backgrounds/grain-overlay background.png` | Global | Overlay (2-4% Opacity) | Tertiary | Cover (repeat) |
| **Homepage** | | | | | |
| Main Hero | `assets/products/[Model]/hero.png` (Select 1) | Home | Hero Section | **Primary** | Cover (center focus) |
| Collection Preview | `assets/products/[Model]/hero.png` (1 per series) | Home | Collections Grid | Secondary | Cover (center focus) |
| SEO Image | `assets/seo/homepage_seo.png` | Meta | OG Image | N/A | Fixed (1200x630) |
| **Collection** | | | | | |
| Series Header | `assets/products/[Model]/macro.png` (Select 1) | Collection | Hero Section | **Primary** | Cover (detail focus) |
| Product Thumbnail | `assets/products/[Model]/tabletop.jpeg` | Collection | Product Grid | Secondary | Contain (no crop) |
| **Product (PDP)** | | | | | |
| PDP Hero | `assets/products/[Model]/hero.png` | PDP | Top Section | **Primary** | Contain (max impact) |
| Detail Shot | `assets/products/[Model]/macro.png` | PDP | Specs / Story | Secondary | Cover (detail focus) |
| Context Shot | `assets/products/[Model]/lifestyle.png` | PDP | Lifestyle / Gallery | Secondary | Cover (mood focus) |
| Catalog View | `assets/products/[Model]/tabletop.jpeg` | PDP | Sticky/Thumbnails | Tertiary | Contain |

---

## C. Frontend Integration Ruleset

### 1. Image Composition Rules
- **Hero Isolation:** Hero images must never have text overlaying the watch itself. Text must sit in negative space or on a solid background adjacent to the image.
- **No Stacking:** Never place a Lifestyle image directly above or below another Lifestyle image. Separate them with solid color blocks, text sections, or product grids.
- **Macro Usage:** Macro shots are for **texture**, not layout fill. Do not use them as background images with text on top unless the contrast is manually verified to be WCAG AA compliant (which is rarely the case with complex macros).

### 2. Background & Texture Rules
- **Grain Opacity:** Hard limit of **4% opacity** for `grain-overlay background.png`. It should be felt, not seen.
- **Dark Mode Only:** The `primary-dark background.png` is the baseline. Do not introduce white or light gray backgrounds for sections.
- **Z-Index:**
  - Layer 0: `primary-dark`
  - Layer 1: `grain-overlay`
  - Layer 2: Content

### 3. Typography & Spacing
- **Vertical Rhythm:** Use a base unit of `8px` or `1rem`. All margins and paddings must be multiples of this unit.
- **Breathing Room:** Minimum `120px` (desktop) / `60px` (mobile) padding between major sections.
- **Text-Image Gap:** Minimum `64px` gap between text columns and image columns on desktop.

### 4. Collection Differentiation
- **Regent:** Classical, elegant. Use symmetrical layouts.
- **Vanguard:** Sport, dynamic. Use asymmetrical or offset layouts.
- **Astralis:** Ethereal, complex. Use ample negative space.
- **Clement:** Authoritative, timeless. Use centered, grounded layouts.

---

## D. Final Coherence Checklist

**Before Deployment, Verify:**

- [ ] **Visual Hierarchy:** Is there only *one* dominant visual per screen view?
- [ ] **Asset Integrity:** Are all product images unwarped (aspect ratio preserved)?
- [ ] **Grain Check:** Is the grain overlay subtle (invisible at arm's length)?
- [ ] **Loading State:** Do Hero images load instantly without layout shift?
- [ ] **Brand Consistency:** Is the correct logo used in Header (Primary) vs Footer (Secondary)?
- [ ] **Collection Logic:** Does the Collection Page Header use a **Macro** shot, not a Hero shot?
- [ ] **Homepage Logic:** Does the Homepage Hero use a **Product** image, not a generic lifestyle shot?
- [ ] **Spacing:** Is there at least `120px` of whitespace between the Hero and the next section?
