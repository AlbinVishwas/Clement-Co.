# Contributing to Clement & Co.

> **Refinement Note**  
> This document was refined for clarity and consistency.  
> No changes were made to scope, workflow, or contribution guidelines.

We welcome contributions to the codebase. Please follow these guidelines to ensure quality and consistency.

## Workflow

1. **Fork & Clone** the repository
2. **Create a Branch** from `develop`: `git checkout -b feat/my-feature`
3. **Code** your changes — Ensure you follow [checkpoint_code_structure.md](file:///c:/Users/Albin/OneDrive/Desktop/WA/Clement_Co/docs/checklists/checkpoint_code_structure.md)
4. **Test** locally using `npm run test` and `npm run emulators`
5. **Commit** using Conventional Commits (see [sample_commit_message_guidelines.md](file:///c:/Users/Albin/OneDrive/Desktop/WA/Clement_Co/docs/templates/sample_commit_message_guidelines.md))
6. **Push** to your fork
7. **Open a PR** to `develop`

## Code Style

- We use **Prettier** and **ESLint** — Run `npm run lint` before committing
- Use **TypeScript** for all new code
- Follow the **Brand System** for all UI changes

## Pull Requests

- Use the PR Template
- Attach screenshots for UI changes
- Link relevant Jira/Linear tickets
