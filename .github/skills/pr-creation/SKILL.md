---
name: pr-creation
description: "Use when asked to create a PR for changes on the current branch."
---

## Title Requirements

**Please ensure your pull request title follows these guidelines**:

- **Format**: [TYPE] [SCOPE] [ADDITIONAL] Short description of the change
- **Types**:
  - **FEATURE**: A new feature
  - **FIX**: A major fix like resolving a critical bug or issue
  - **HOTFIX**: A small and urgent fix, typically for critical issues.
  - **REFACTOR**: A refactor of the code to improve functionality
- **Scopes**:
  - **STOREFRONT**: Changes related to the storefront interface and user experience.
  - **BACKEND**: Changes related to the server-side logic and database interactions.
  - **TESTS**: Changes related to adding or updating tests.
- **Additional**:
  - **SEO**: Changes related to search engine optimization.
  - **DEVOPS**: Changes related to development operations, infrastructure, and deployment processes.
  - **DEPENDENCY**: Changes related to updating or managing project dependencies.

## Always use this template for the PR description:

### Description

> **Summary of the proposed change**:
> Briefly and clearly explain what problem this PR solves, what new functionalities it adds, or what improvements it includes.

### Type of Change

- [ ] Fix
- [ ] Feature
- [ ] Refactor
- [ ] Other (please specify):

### Changes Made

> **List of changes**:
> Detail the specific changes made to the code. This may include:

- File `example.ts`: Brief description of the change.
- File `another-example.ts`: Brief description of the change.

#### Additional Notes

> **Additional notes**:
> Any other information you consider important. This could be things like known issues, design decisions, etc.

## Always ask for review of the title and description before creating the pull request
