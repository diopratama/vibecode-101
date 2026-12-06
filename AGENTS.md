# AGENTS.md

Mandatory rules for AI coding agents working in `vibecode-101`.

## 1. Project Overview
- **Purpose**: Reference documentation, templates, and a runnable Pac-Man + Leaderboard API example demonstrating structured, secure vibecoding.
- **Language**: Write all documentation, code comments, and commit messages in English.
- **Primary PRD**: See [PRD.md](PRD.md) for scope and non-goals.
- **Example Stack**: Node 22, TypeScript (`strict: true`), Vite, Express, Zod, Helmet, `express-rate-limit`, Vitest, ESLint.

## 2. Key Commands
Run inside `examples/pacman-leaderboard/`:
- Install: `npm install`
- Dev (UI + API): `npm run dev`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`
- Test: `npm test`
- Build: `npm run build`
- Security audit: `npm audit --audit-level=high`

## 3. Quality & Anti-Slop Rules
1. **Read before writing**: Inspect existing files and helpers before adding new code. Do not duplicate logic.
2. **Small, focused diffs**: Complete one task at a time without modifying unrelated files.
3. **No hallucinations or placeholders**:
   - Never import packages missing from `package.json` without approval.
   - Never leave `TODO`s, silent mocks, or empty `catch` blocks in production code.
   - Verify all commands and file paths before citing them.
4. **Honest tests**: Never delete, `skip`, or weaken assertions to make a failing test pass.

## 4. Security Rules
See [.agents/rules/security.md](.agents/rules/security.md) for always-on security guardrails.

## 5. Definition of Done
A code change is complete only when:
- It matches the scope in `PRD.md`.
- `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` pass after the final edit.
