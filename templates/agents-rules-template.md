# AGENTS.md — Project Rules & Guardrails

This file is the mandatory guide for AI coding agents working in this repository.

## 1. Project Overview
- **Goal**: [Explain in 1-2 sentences]
- **Primary PRD**: See `PRD.md` for feature scope and *non-goals*.
- **Tech Stack**: [e.g., TypeScript strict, Next.js App Router, Prisma, Vitest]

## 2. Key Commands
- Dev server: `npm run dev`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint`
- Test: `npm test`

## 3. Quality & Anti-Slop Rules
1. **Read before writing**: Always inspect existing files and helpers before creating new functions. Never duplicate logic.
2. **Small, focused changes**: Work on one task at a time. Do not modify code outside the task scope.
3. **No hallucinations or placeholders**:
   - Do not import packages not listed in the manifest without explicit approval.
   - Do not leave `TODO`s, silent mock data, or empty `catch` blocks.
   - If blocked or documentation is unclear, stop and report.
4. **Honest tests**: Never delete, `skip`, or weaken test assertions just to make tests pass.

## 4. Security Rules
1. **No Hardcoded Secrets**: Never put API keys, tokens, or fallback secrets (`|| "dev-secret"`) in code.
2. **Input Validation**: Every endpoint/server action must validate input using a schema (Zod/Pydantic/etc.).
3. **Server-Side Authorization**: Always verify authentication and resource ownership on the server for every read/write/delete operation.
4. **Safe Queries**: Use an ORM or *parameterized queries*. Never build SQL/shell commands via string concatenation.

## 5. Definition of Done
A change may only be reported as complete when:
- Implementation matches the criteria in `PRD.md`.
- `typecheck`, `lint`, and `test` have been run **after the final edit** and all pass.
