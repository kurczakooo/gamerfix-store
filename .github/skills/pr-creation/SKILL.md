---
name: pr-creation
description: "Use when asked to create a PR for changes on the current branch."
---

# Instructions

## Before Creating the PR

**Review all commits on the branch** to establish a full view of all changes and understand everything that was done to the code. This ensures more accurate PR titles and descriptions:

1. Use `git log` to review all commits on the branch compared to the base branch
2. Analyze the commit messages, file changes, and patterns
3. Understand the scope: which parts of the codebase were affected (backend, storefront, etc.)
4. Identify the main purpose: is it a feature, fix, refactor, or multiple types?
5. Document both the high-level changes and specific file modifications
6. Note any dependencies, breaking changes, or important design decisions

This comprehensive view helps create accurate titles and descriptions that reflect the full scope of work.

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
