# Asset Usage Guidelines

## 1. Purpose of This Document

For a luxury horology brand, visual and typographic consistency is non-negotiable. Every asset—from fonts to product imagery—must be deployed with precision and intent. Inconsistent usage erodes brand equity, undermines craftsmanship perception, and dilutes the premium positioning that defines Clement & Co.

This document serves as the single authoritative reference for how every asset in the repository must be used. Designers, developers, and AI tools must comply with these guidelines without exception. Deviations are not permitted unless explicitly approved through the change control process outlined in Section 11.

## 2. Asset Categories Overview

The Clement & Co. asset repository is organized into the following categories:

**Brand Assets**  
Core identity elements including the wordmark, monogram, and logo compositions. These define the visual signature of the brand.

**Fonts**  
Two typefaces with strictly defined roles: Stardom for brand identity, Boska Variable for all content and interface text.

**Backgrounds**  
Minimal, monochrome foundation layers that establish atmospheric depth without competing with content.

**Product Imagery**  
Semantically categorized watch photography serving distinct editorial and functional purposes across the user experience.

**UI Assets**  
Icons, interface elements, and graphical components that support navigation and interaction.

**SEO Assets**  
Open Graph images and social media preview assets optimized for external platform requirements.

## 3. Font Usage Guidelines

### Approved Font Inventory

| Font Family | File(s) | Purpose |
|-------------|---------|---------|
| Stardom | `stardom-regular.woff2` | Logo and brand wordmark only |
| Boska Variable | `boska-variable.woff2`, `boska-variableitalic.woff2` | All editorial, UI, and content text |

### Role Definitions

**Stardom**  
Reserved exclusively for the Clement & Co. wordmark and logo compositions. Must never be used for body text, headings, captions, UI labels, or any content outside brand identity applications.

**Boska Variable**  
The sole typeface for all readable text across the website and digital touchpoints. This includes:
- Editorial headings (H1–H6)
- Body copy and long-form content
- Product descriptions and specifications
- UI labels, buttons, and navigation
- Form fields and system messages

### Variable Font Usage Philosophy

Boska Variable supports a continuous weight axis. Use intermediate weights to establish clear typographic hierarchy without introducing additional font families. Recommended weight ranges:
- Display headings: 600–700
- Subheadings: 500–600
- Body text: 400–450
- Captions and metadata: 350–400

### Italic Usage Rules

The italic variant (`boska-variableitalic.woff2`) is provided for semantic emphasis, product names requiring distinction, and carefully considered editorial accents. Do not use italics for:
- Entire paragraphs or blocks of text
- UI labels or navigation elements
- Decorative or stylistic variation

### Accessibility and Readability Considerations

- Minimum body text size: 16px
- Line height for body text: 1.6–1.8
- Maintain WCAG AA contrast ratios at minimum
- Avoid extreme weight shifts within single text blocks
- Test all font weights at intended sizes before deployment

### Do / Do Not

**Do:**
- Use Stardom only for the logo wordmark
- Use Boska Variable for all other text
- Leverage variable weight axis for hierarchy
- Maintain readability as the primary goal

**Do Not:**
- Use Stardom for headings, body text, or UI elements
- Introduce additional font families under any circumstance
- Apply artificial bold, italic, or oblique styles via CSS
- Override font smoothing or rendering hints

## 4. Background Asset Usage Guidelines

### Asset Inventory

| Asset Name | Purpose |
|------------|---------|
| `primary-dark` | Deep charcoal / near-black base background |
| `grain-overlay` | Ultra-subtle monochrome grain overlay |

### Purpose & Application

**primary-dark**  
The foundational background color establishing depth and luxury. This is the default surface for all major layout containers, hero sections, and content areas. It provides the atmospheric canvas against which all other elements are composed.

**grain-overlay**  
A fine-grain texture applied as a subtle overlay to reduce digital flatness and introduce analog warmth. The grain must remain barely perceptible—detectable only upon close inspection.

### Layering Philosophy

Background assets are layered in this exact order:
1. `primary-dark` as the base surface
2. `grain-overlay` at low opacity (see below)
3. Content and foreground elements

### Recommended Opacity Range for Grain

Grain overlay opacity must remain between **2%–8%**. Higher values introduce visual noise that competes with content. Lower values render the effect imperceptible.

### Where Backgrounds May and May Not Be Used

**Permitted:**
- Full-page backgrounds
- Section containers
- Hero areas
- Modal and overlay backgrounds

**Prohibited:**
- Over product imagery
- Within text blocks
- As decorative elements
- In components requiring pure white or transparent backgrounds

### Explicit Prohibitions

Do not introduce:
- Patterned backgrounds
- Gradients (except where explicitly defined in UI components)
- Photographic backgrounds
- Colored or tinted background variations
- Additional texture overlays

## 5. Product Image Usage Guidelines

### Image Type Semantics

Product imagery is categorized by semantic intent. Each category serves a distinct purpose and must not be interchanged.

| Image Type | Purpose | Typical Usage |
|------------|---------|---------------|
| `hero` | Establishing shot, primary product introduction | Homepage, collection landing pages, marquee product reveals |
| `tabletop` | Clean studio shot on neutral surface | Product grid thumbnails, catalog views, quick reference |
| `macro` | Extreme close-up revealing craftsmanship details | Editorial features, technical storytelling, detail galleries |
| `lifestyle` | Product in context, worn or styled | Campaign imagery, aspirational positioning, social content |

### Where Each Image Type Should Be Used

**Hero**  
Large-format placements requiring maximum visual impact. Hero images anchor major layout sections and set emotional tone. Use for:
- Homepage hero image (use any one of the images from the `products` folder in assets)
- Homepage collection previews (use the hero image of any one of the models in each series/collection)
- Collection page headers
- Homepage feature carousels
- Product detail page primary image

**Tabletop**  
Consistent, repeatable product representation for browsing and comparison. Use for:
- Product grid tiles
- Quick-view previews
- Search results
- Archive and catalog pages

**Macro**  
Detail-focused storytelling that communicates material quality and finishing. Use for:
- Collection page headers (use the macro shot of any one of the models in each series/collection)
- Technical specification sections
- Craftsmanship narratives
- Zoomable detail galleries
- Editorial deep-dives

**Lifestyle**  
Contextual imagery establishing aspiration and use case. Use for:
- Brand storytelling sections
- Campaign landing pages
- Social proof and testimonial pairings
- Lifestyle content modules

### Rules Against Reuse or Role Swapping

Do not:
- Use a `hero` image as a `tabletop` thumbnail
- Crop a `lifestyle` image to simulate a `tabletop` shot
- Substitute a `macro` image where a `hero` is required
- Interchange image types to fill gaps in the asset library

Each image type is intentionally composed for its role. Repurposing compromises composition, framing, and visual hierarchy.

### Cropping and Composition Expectations

All product images must:
- Respect original aspect ratios unless explicit crops are provided
- Maintain adequate clear space around the primary subject
- Avoid arbitrary cropping that truncates key details
- Preserve intentional negative space and composition balance

## 6. Brand Asset Usage Guidelines

### Logo Usage Principles

The Clement & Co. logo consists of the wordmark set in Stardom. It is the primary identifier of the brand and must be treated with absolute consistency.

**Approved usage:**
- Homepage header
- Footer branding
- Email signatures
- Splash screens and loading states

### Monogram Usage Rules

The monogram is a condensed brand mark for contexts where the full wordmark is impractical. Use the monogram for:
- Favicon
- Social media profile images
- App icons
- Compact UI contexts (e.g., mobile navigation)

Do not use the monogram as a decorative element or pattern fill.

### Clear Space Expectations

Maintain clear space around all logo and monogram applications. As a conceptual rule, preserve a buffer zone equivalent to the height of the logo's smallest letterform on all sides. This ensures the brand mark remains visually isolated and legible.

### Prohibitions

The following actions are strictly prohibited:
- Stretching, condensing, or skewing the logo or monogram
- Recoloring outside approved brand palette
- Applying effects (drop shadows, outlines, gradients, glows)
- Rotating the logo to non-horizontal orientations
- Placing the logo over busy or low-contrast backgrounds
- Incorporating the logo into illustrative compositions

## 7. UI Asset Usage Guidelines

### Icon Usage Consistency

All UI icons must share consistent visual language:
- Uniform stroke weight
- Consistent corner radius treatment
- Aligned optical sizing
- Monochrome palette

Do not mix icon styles (e.g., filled and outlined icons in the same interface).

### Stroke Weight Consistency

Icon stroke weight should match the overall UI density:
- Standard icons: 1.5px–2px stroke
- Small icons (< 20px): 2px stroke for legibility
- Large decorative icons: Use discretion, but maintain proportional consistency

### Color Usage Restrictions

Icons inherit color from their context. Do not:
- Apply arbitrary colors to icons
- Use gradients or multi-tone fills
- Introduce decorative colorization outside defined interaction states

Acceptable color usage:
- Default state: neutral gray or white
- Hover state: slight opacity or color shift per design system
- Active/selected state: accent color per design system

### Avoidance of Decorative UI Elements

UI assets exist to serve functional clarity, not ornamentation. Do not:
- Add icons purely for decoration
- Use oversized or stylized icons that compete with content
- Introduce illustrative elements that do not support navigation or comprehension

### Button Treatment Standards

All buttons must have solid, visible backgrounds that communicate affordance and hierarchy. Ghost buttons (transparent or outline-only buttons) are prohibited across the entire website.

**Rationale:**  
Ghost buttons undermine the premium tactility and clarity expected in luxury interfaces. They introduce ambiguity, reduce accessibility, and appear lightweight in contexts demanding visual authority.

**Prohibited:**
- Transparent background buttons with outline/border only
- Hollow or outline-style buttons
- Buttons that rely solely on border strokes for definition

**Required:**
- Solid background fills for all button states
- Clear visual weight and presence
- Defined hover and active states with background color shifts

## 8. SEO & Social Asset Usage

### OG Image Intent

Open Graph (OG) images are the visual preview displayed when pages are shared on social platforms, messaging apps, and search results. They must:
- Represent the content of the specific page
- Maintain brand visual consistency
- Meet platform technical requirements (1200×630px recommended)

### When to Use Homepage vs Collection vs Product OG

| Page Type | OG Image Content |
|-----------|------------------|
| Homepage | Brand hero image or primary brand visual |
| Collection | Collection-specific hero or representative product from that collection |
| Product | Primary product hero image with minimal text overlay (product name optional) |

### Rules Against Generating Multiple Variants Unnecessarily

Do not create:
- Multiple OG image variants for A/B testing
- Seasonal or time-sensitive OG images unless explicitly planned
- Decorative or stylized OG images that deviate from actual page content

Each page should have one canonical OG image that accurately represents its content.

## 9. Performance & Optimization Principles

### Why Minimal Assets Are Preferred

Every asset incurs:
- Storage cost
- Transfer bandwidth
- Maintenance overhead
- Cognitive load for developers and designers

The asset library is intentionally lean. Adding unused or speculative assets dilutes this discipline. Only assets with defined, active use cases belong in the repository.

### Why WebP Conversion Is Deferred to the Build Pipeline

Image format optimization is a build-time concern, not a source asset concern. Source assets remain in their original, highest-quality format (PNG, JPEG). The build pipeline handles:
- WebP conversion
- Responsive image generation
- Compression and quality tuning

This separation ensures:
- Source assets remain editable and uncompromised
- Optimization is consistent and automated
- Manual format juggling is eliminated

### Why Unused Assets Must Not Be Added "Just in Case"

"Just in case" assets lead to:
- Repository bloat
- Confusion over canonical vs deprecated assets
- Maintenance burden as assets proliferate unchecked

Only add assets when there is an immediate, defined use case in the codebase.

## 10. Do / Do Not Summary

### Mandatory Rules

**Do:**
- Use Stardom exclusively for the logo wordmark
- Use Boska Variable for all other text
- Apply `grain-overlay` at 2%–8% opacity only
- Use semantically correct product image types
- Maintain clear space around brand assets
- Limit UI icons to functional purposes
- Create one OG image per page, accurately representing content
- Keep the asset library lean and intentional

### Prohibited Actions

**Do Not:**
- Use Stardom for body text, headings, or UI
- Introduce additional font families
- Apply decorative or patterned backgrounds
- Swap or repurpose product image types
- Stretch, recolor, or apply effects to logos
- Mix icon styles within the same interface
- Add decorative UI elements
- Use ghost buttons (transparent/outline-only buttons)
- Generate multiple OG variants without justification
- Add unused assets "just in case"
- Override font rendering or smoothing

## 11. Authority & Change Control

This document is the final authority on asset usage for Clement & Co. Any deviation must be justified by a documented design decision and reviewed by the brand systems architect or frontend governance lead.

**To propose a change to these guidelines:**
1. Document the rationale and specific use case
2. Present visual examples or prototypes
3. Submit for review and approval
4. Update this document only after approval

Designers, developers, and AI tools must comply with these guidelines as written. Unapproved deviations compromise brand integrity and will be rejected during review.

---

**Document Version:** 1.0  
**Last Updated:** 2025-12-20  
**Authority:** Brand Systems Architecture / Frontend Governance
