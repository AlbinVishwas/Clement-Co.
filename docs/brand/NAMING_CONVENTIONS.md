# Naming Conventions

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, conventions, or naming patterns.

**Project:** Clement & Co. Website  
**Scope:** Codebase, Assets, Design Tokens

---

## 1. Codebase

### Files & Directories
- **React Components:** `PascalCase.tsx` (e.g., `ProductCard.tsx`)
- **Utility Files:** `kebab-case.ts` (e.g., `format-currency.ts`)
- **Styles:** `kebab-case.module.css` (if using modules)

### Variables & Functions
- **Variables:** `camelCase` (e.g., `isLoading`, `productData`)
- **Constants:** `UPPER_SNAKE_CASE` (e.g., `MAX_ITEMS_PER_PAGE`)
- **Functions:** `camelCase` (e.g., `fetchProductData`)
- **React Components:** `PascalCase` (e.g., `function HeroSection() {}`)

---

## 2. CSS / Design Tokens

- **Colors:** `--color-[name]-[shade]` (e.g., `--color-navy-900`)
- **Spacing:** `--space-[size]` (e.g., `--space-4`, `--space-8`)
- **Fonts:** `--font-[type]` (e.g., `--font-serif`, `--font-sans`)

---

## 3. Assets

### Images
- **Format:** `[category]-[name]-[variant].[ext]`
- **Examples:**
  - `product-regent-marquise-hero.jpg`
  - `ui-icon-chevron-right.svg`

### 3D Models
- **Format:** `[collection]-[model].glb`
- **Examples:**
  - `regent-marquise.glb`
  - `vanguard-aerosport.glb`

---

## 4. Git

### Branches
- **Format:** `[type]/[description]`
- **Examples:**
  - `feat/3d-viewer`
  - `fix/mobile-nav`
  - `docs/brand-guidelines`

### Commits
- **Standard:** Conventional Commits format
- **Examples:**
  - `feat: add 3d viewer component`
  - `fix: resolve mobile padding issue`
  - `docs: update readme`
