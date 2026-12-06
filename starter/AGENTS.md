# AGENTS.md

House rules for AI coding agents working in this project.

## 1. Project Context
- Read `PRD.md` before proposing changes or writing code.
- Stay strictly within the MVP scope and respect Non-Goals.

## 2. Quality & Anti-Slop Rules
1. **Read before writing**: Inspect existing files before creating new ones. Reuse existing helpers.
2. **Small steps**: Build and verify one small piece at a time.
3. **No fake completion**: Never leave `TODO`s, silent mock data, or skipped/weakened tests.
4. **Verify packages**: Never install a package without checking that it exists and is maintained.

## 3. Security Rules
See `.agents/rules/security.md` for mandatory always-on security rules.

## 4. Definition of Done
Only report a task complete after running typecheck, lint, and tests on the final edit and observing them pass.
