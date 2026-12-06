# PRD: Vibecode 101

> **Status**: Active
> **Last Updated**: 2026-12-07

## 1. Problem & Goal
- **Problem**: Developers using AI coding assistants often skip specifications, accept unverified code, and ship avoidable bugs or security vulnerabilities.
- **Goal**: Provide a practical, English-language reference repository for structured vibecoding, backed by a working full-stack example (`examples/pacman-leaderboard`) that passes automated type, lint, test, and security checks.
- **Success Metrics**:
  - Every session doc maps to concrete, verifiable practices.
  - The runnable example passes `typecheck`, `lint`, `test`, `build`, and `npm audit --audit-level=high`.

## 2. Target Users
- Developers and teams using AI coding agents (Antigravity, Claude Code, Cursor, Copilot, Codex) who want predictable, maintainable, and secure output.

## 3. Tech Stack & Constraints
- **Documentation**: GitHub-flavored Markdown in English.
- **Example App (`examples/pacman-leaderboard`)**: Node 22, TypeScript (strict), Vite, HTML5 Canvas, Express, Zod, Helmet, `express-rate-limit`, Vitest, ESLint.
- **Constraints**:
  - No external paid databases required to run the example locally.
  - All repo documentation and code comments must remain in English.

## 4. Functional Requirements (MVP)
- [x] **[FR-1] Core Guides**: Sessions 01-04 covering PRD-first development, Agent Skills/Context, Anti-Slop/Hallucination, and AI Code Security.
- [x] **[FR-2] Reusable Templates**: Ready-to-copy PRD, `AGENTS.md`, and Security Review Checklist templates.
- [x] **[FR-3] Workflow Comparison**: Session 05 comparing common "prompt-and-pray" habits against structured vibecoding workflows.
- [x] **[FR-4] End-to-End Case Study & Runnable App**: Session 06 plus `examples/pacman-leaderboard` implementing a playable Pac-Man game and a hardened Leaderboard API.
- [x] **[FR-5] Repository Dogfooding**: Root `PRD.md`, `AGENTS.md`, `.agents/rules/security.md`, `sonar-project.properties`, `.gitignore`, and GitHub Actions CI.

## 5. Non-Goals (Out of Scope)
- User authentication or persistent external database hosting for the Pac-Man demo.
- Multi-language translations inside this repository (English only).
