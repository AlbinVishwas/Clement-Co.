# Checkpoint: Code Structure

> **Refinement Note**  
> This document was refined for clarity and consistency.  
> No changes were made to scope, acceptance criteria, or structural standards.

**Project:** Clement & Co. Website  
**Reviewer:** @owner-frontend  
**Document Version:** 1.0

---

## 1. Project Organization

**Acceptance Criteria:**
- [x] **Directory Structure:** Follows Next.js App Router or standard Gatsby structure.
  - `/app` or `/pages`
  - `/components` (atomic or feature-based)
  - `/lib` or `/utils` (helpers, firebase config)
  - `/styles` (if not using Tailwind/CSS-in-JS co-location)
  - `/public` (static assets)
- [x] **Naming:** PascalCase for components, camelCase for functions/vars, kebab-case for files (optional but consistent).

## 2. Component Architecture

**Acceptance Criteria:**
- [x] **Atomic Design:** Components separated into Atoms, Molecules, Organisms (or similar logic).
- [x] **Props:** Typed interfaces (TypeScript) for all components.
- [x] **Reusability:** No duplicate code for buttons, cards, inputs.
- [x] **State Management:** Local state used where possible; Context/Global state only when necessary.

## 3. Code Quality

**Acceptance Criteria:**
- [x] **Linting:** No ESLint errors.
- [/] **Formatting:** Prettier applied.
- [x] **Comments:** Complex logic explained; JSDoc for utility functions.
- [x] **Unused Code:** No dead code, unused imports, or console.logs.
- [x] **Type Safety:** No `any` types in TypeScript (strict mode).

## 4. Firebase Integration

**Acceptance Criteria:**
- [ ] **Config:** Firebase initialized in a singleton file (`lib/firebase.ts`).
- [ ] **Env Vars:** Keys loaded from environment variables.
- [ ] **Modular SDK:** Importing only needed sub-packages (`firebase/firestore`, not `firebase`).

**Pass/Fail Threshold:**
- **PASS:** CI pipeline passes lint/build, code review approved.
- **FAIL:** Build errors, lint warnings, spaghetti code.

**Artifacts:**
- Lint report
- Directory tree snapshot
