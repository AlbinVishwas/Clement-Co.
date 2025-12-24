# Component Guidelines

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, component specifications, or design intent.

**Project:** Clement & Co. Website  
**Framework:** React / Next.js

---

## 1. Buttons

### Primary Button
- **Usage:** Main Call to Action (e.g., "Inquire", "Explore Collection")
- **Style:** Satin Gold background (`#C5A059`), Deep Navy text (`#050B14`), uppercase, wide letter-spacing
- **Hover State:** Darker Gold (`#D4B875`)

### Secondary Button
- **Usage:** Alternative actions (e.g., "View Specifications")
- **Style:** Transparent background, Platinum border (`#E2E8F0`), White text
- **Hover State:** White background, Navy text

### Outline Button
- **Usage:** Subtle actions, secondary CTAs on dark backgrounds
- **Style:** Transparent background, Gold border, Gold text
- **Hover State:** Gold background, Navy text

### Text Link
- **Usage:** Inline navigation, footer links
- **Style:** Gold text, underlined on hover

---

## 2. Cards

### Product Card
- **Content:** Image, Name (Serif font), Price (Sans font), "View" link
- **Behavior:** Entire card clickable; Hover effect includes Gold border (50% opacity), large shadow, `-4px` translateY
- **Background:** Slate (`#0F172A`) with subtle border (`#E2E8F0` at 10% opacity)

### Feature Card
- **Content:** Icon, Title, Description
- **Style:** Minimal, centered text, same base style as Product Card

---

## 3. Navigation

### Header
- **Desktop Layout:** Logo left/center, navigation links right/split
- **Behavior:** Transparent background transitions to solid Navy on scroll
- **Mobile Layout:** Hamburger menu with slide-out drawer (Navy background)

### Footer
- **Layout:** 4 columns (Brand, Collections, Legal, Social)
- **Style:** Charcoal background (`#334155`), subdued text colors

---

## 4. Forms

### Inputs
- **Style:** Navy background (50% opacity), Platinum border (20% opacity)
- **Focus State:** Ring and border become Gold (`#C5A059`)
- **Placeholder:** Charcoal text (`#334155`)
- **Typography:** 14px, White text

### Validation
- **Error State:** Red border and ring (`#EF4444`)
- **Success State:** Green checkmark icon
