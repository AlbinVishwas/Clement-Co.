# Font Usage Guidelines

## Purpose of This Document

Typography is a cornerstone of brand identity, especially for a luxury horology brand where precision, elegance, and consistency directly reflect craftsmanship and attention to detail. Inconsistent typography erodes brand perception and undermines the premium positioning that Clement & Co. represents.

This document serves as the single source of truth for all typographic decisions across design and development. It is authoritative and must be followed without deviation. All team members, contributors, and collaborators are required to reference this document before implementing any text-based design or code.

---

## Approved Font Inventory

The Clement & Co. brand uses exactly two typefaces. No additional fonts may be introduced under any circumstances.

| Font Name | File Name(s) | Intended Usage |
|-----------|--------------|----------------|
| **Stardom** | `stardom-regular.woff2` | Brand identity and logo only |
| **Boska Variable** | `boska-variable.woff2`<br>`boska-variableitalic.woff2` | All editorial content, UI elements, body text, headings, and labels |

**Restriction**: No other fonts are permitted. Do not introduce alternative typefaces, fallback fonts beyond system defaults, or experimental typography without explicit written approval and documented rationale.

---

## Font Role Definitions

### Stardom

**Permitted Usage**:
- Logo and wordmark rendering
- Brand lockup displays
- Isolated brand identity contexts where the Clement & Co. name appears as a graphic element

**Prohibited Usage**:
- Paragraph text
- User interface labels
- Navigation elements
- Product descriptions
- Editorial content
- Headings or subheadings outside of the brand lockup
- Any context where readability or accessibility is a functional requirement

**Critical Note**: Stardom is a display typeface optimized for brand recognition, not legibility at scale. Its use must remain strictly confined to brand identity applications.

---

### Boska Variable

**Primary Role**: All readable content across the entire project.

**Usage Scope**:
- Headlines (H1, H2, H3, H4, H5, H6)
- Body text and paragraphs
- Captions, meta text, and annotations
- Navigation links and menu items
- Buttons, form labels, and interactive UI elements
- Product specifications and technical details
- Editorial and marketing copy

**Why Variable**: Boska Variable provides a spectrum of weights that allow for typographic hierarchy, emphasis, and tonal variation without loading multiple font files. This supports both performance and design flexibility.

---

## Typography Hierarchy

The following hierarchy defines recommended font-weight ranges for common text elements. Exact sizes are determined by responsive design context and are not prescribed here.

| Element | Font | Weight Range | Notes |
|---------|------|--------------|-------|
| **Logo / Wordmark** | Stardom | Regular (400) | Do not alter weight or stretch |
| **H1 (Hero)** | Boska Variable | 600–700 | Reserved for top-level page titles |
| **H2 (Section)** | Boska Variable | 500–600 | Section headings, major dividers |
| **H3 (Subsection)** | Boska Variable | 500–600 | Subsection titles, content blocks |
| **Body Text** | Boska Variable | 400–450 | All paragraph and readable content |
| **Small / Meta Text** | Boska Variable | 400–450 | Captions, footnotes, timestamps |
| **Buttons / UI Labels** | Boska Variable | 500–600 | Interactive elements requiring emphasis |

**Guideline**: Use weight to establish hierarchy, not size alone. Avoid extreme weights (below 300 or above 700) unless absolutely necessary for a specific design intent.

---

## Variable Font Usage Rules

Boska Variable supports a continuous range of weights, offering precise control over typographic tone and hierarchy.

### Safe Weight Ranges

| Context | Recommended Weight Range | Rationale |
|---------|--------------------------|-----------|
| **Headlines** | 500–700 | Provides authority and presence without appearing overly heavy |
| **Body Text** | 400–450 | Ensures readability and visual comfort over extended reading |
| **Meta Text** | 400–450 | Maintains legibility at smaller sizes |

### Prohibited Practices

- **Do not use weights below 300**: Thin weights compromise readability, especially on lower-resolution displays and mobile devices.
- **Do not use weights above 700**: Excessive boldness appears aggressive and detracts from the refined brand tone.
- **Do not arbitrarily vary weight**: Each weight change must serve a clear hierarchical or communicative purpose.

### Variable Font Advantages

- Single file serves multiple design needs
- Reduces HTTP requests and improves page load performance
- Allows fine-tuned weight adjustments for optical balance
- Supports responsive typography without multiple font downloads

---

## Italic Usage Rules

Boska Variable Italic is available for editorial emphasis and stylistic nuance.

### Acceptable Italic Usage

- Emphasis within editorial content (e.g., product feature highlights)
- Titles of publications, collections, or special editions
- Foreign words or technical terms requiring distinction
- Pullquotes or testimonials where tonal differentiation is desired

### Prohibited Italic Usage

- Long-form body text (reduces readability)
- Headings or titles unless editorially justified
- Navigation or UI labels (creates visual inconsistency)
- Arbitrary stylistic decoration

**Guideline**: Use italics sparingly and with intent. Overuse diminishes their communicative value and creates visual clutter.

---

## Accessibility & Readability Guidelines

Typography must serve all users, including those with visual impairments or reading difficulties.

### Line Height

- **Body text**: Minimum 1.5× the font size
- **Headings**: Minimum 1.2× the font size
- **Small text**: Minimum 1.6× the font size for improved legibility

### Contrast

- Ensure all text meets WCAG AA contrast ratios (4.5:1 for body text, 3:1 for large text)
- Avoid using light weights (below 400) on low-contrast backgrounds

### Weight Considerations

- Do not use weights below 400 for body text
- Avoid ultra-light weights for any text smaller than 18px
- Ensure sufficient weight for readability on dark backgrounds

### Mobile Readability

- Prefer weights 400–500 for mobile body text
- Avoid excessive weight variation on small screens
- Test typography at actual device resolutions, not just scaled browser windows

---

## Performance Guidelines

Typography performance directly affects user experience and SEO.

### File Format

- **Only WOFF2 is used**: Modern browsers support WOFF2, which provides superior compression and faster load times.
- **No legacy formats**: Do not include TTF, OTF, or WOFF unless targeting legacy browsers (which is not a project requirement).

### Loading Strategy

- **Load only what is used**: Do not preload fonts for weights or styles that are not actively used on a page.
- **Variable fonts reduce requests**: Boska Variable consolidates multiple weights into a single file, eliminating the need for multiple HTTP requests.
- **Font-display strategy**: Use `font-display: swap` to prevent invisible text during font loading.

### Best Practices

- Subset fonts if possible to remove unused glyphs (Latin character set only for this project)
- Preload critical fonts (Boska Variable) in the `<head>` of the document
- Do not load Stardom unless the logo or brand lockup is rendered on the page

---

## Do / Do Not Rules

### Do

- Use Boska Variable for all readable content
- Use Stardom exclusively for the logo and brand lockup
- Use variable font weights to establish clear hierarchy
- Test typography on multiple devices and screen sizes
- Prioritize readability and accessibility over stylistic experimentation
- Reference this document before implementing any typographic changes

### Do Not

- Do not use Stardom for paragraphs, headings, or UI elements
- Do not introduce additional fonts without formal approval and documentation
- Do not mix fonts arbitrarily or without clear communicative intent
- Do not simulate bold or italic styles via CSS (`font-weight` or `font-style`) for fonts that do not support them
- Do not use weights below 300 or above 700 without design justification
- Do not apply decorative or experimental typography that undermines brand consistency
- Do not ignore accessibility guidelines in favor of aesthetic preference

---

## Final Authority Statement

This typography system is locked and represents a deliberate, strategic decision aligned with the Clement & Co. brand identity.

**Any deviation from these guidelines requires**:
1. Explicit written justification
2. Review by the design and development leads
3. Documentation of the rationale and expected impact
4. Update to this document to reflect the change

**This document must be referenced**:
- Before designing any new page, component, or marketing material
- Before implementing any text-rendering code
- Before making font-related configuration changes
- Before onboarding new team members or contributors

Consistency is non-negotiable. Typography is a visual contract with the user, and breaking that contract erodes trust, clarity, and brand equity.

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Owner**: Brand Systems & Frontend Architecture
