# Session 02: Agent Skills, Rules & Context Management

Modern AI agents don't rely on a single giant *system prompt*. To keep outputs consistent and prevent the agent from forgetting conventions, we split knowledge into **Rules**, **Skills**, and **Tools/MCP**.

---

## 1. Understanding the Agent Ecosystem

| Component | Primary Role | Example Usage |
| :--- | :--- | :--- |
| **Project Rules** (`AGENTS.md`, `.cursorrules`, rules) | Permanent rules that always apply across the entire repo. | Coding style, naming conventions, required test commands, restricted files. |
| **Agent Skills** (`SKILL.md`) | Modular instruction & procedure packs loaded only when relevant. | Database migration procedures, building UI components per design system, security review checklists. |
| **MCP Servers** (Model Context Protocol) | Bridges connecting the agent to external systems or real-time docs. | Inspecting local DB schemas, fetching up-to-date library docs, interacting with GitHub/Linear/Browser. |
| **Subagents** | Isolated agents with clean context for specialized tasks. | Researching large codebases without polluting the main context, or verifying UI in a browser. |

---

## 2. Most Useful Agent Skills for Vibecoding

When building or selecting *skills* for your vibecoding workflow, prioritize these categories:

### A. Planning & Architecture Skill
- Turns an idea or PRD into a step-by-step plan before editing code.
- Forces the agent to identify which files will be modified and what risks exist.

### B. Documentation Grounding Skill
- Fetches up-to-date versioned documentation (e.g., via a docs MCP or official `llms.txt`) before integrating fast-moving SDKs/frameworks (Next.js, Tailwind v4, Supabase, etc.).

### C. Test-Driven & Verification Skill
- Instructs the agent to always run *linters*, *typecheckers*, and *unit tests* after editing code.
- Prohibits the agent from claiming a task is "done" until verification commands actually pass.

### D. Code Review & Anti-Slop Skill
- Re-inspects the *git diff* for duplicated logic, overly long functions, *dead code*, or leftover *mocks/placeholders*.

### E. Security Audit Skill
- Reviews code changes against common vulnerabilities (input validation, authentication, authorization, secret leaks, and dependency safety).

### F. Browser / E2E Testing Skill
- For web apps: opens the app in a real browser, clicks through core flows, and inspects *console errors* directly rather than guessing from code alone.

---

## 3. Best Practices for Writing `AGENTS.md` / Rules

Your root rules file (`AGENTS.md` or IDE rules) should be **concise, specific, and verifiable**. Avoid long essays—they waste *context window* budget.

Include at least these 5 essentials:
1. **Tech Stack & Versions**: e.g., *"Node 22, TypeScript strict, Next.js App Router, Prisma"*.
2. **Key Commands**: How to run dev server, tests, lint, and build (`npm test`, `npm run lint`).
3. **Directory Structure**: Where business logic, UI components, and tests live.
4. **Strict Guardrails**: e.g., *"Do not install new packages without approval"*, *"Do not edit old migrations"*, *"Never hardcode API keys"*.
5. **Definition of Done**: New code is only complete when `typecheck` and `test` pass.

> See the [`AGENTS.md` Template](../templates/agents-rules-template.md) for a ready-to-use starting point.

---

## 4. Context Hygiene (Keeping Context Healthy)

The longer a single conversation runs, the higher the risk of the agent losing focus (*context rot*).

- **1 Feature / 1 Issue = 1 Session**: Once a feature is done and committed, start a fresh session referencing `PRD.md` and `AGENTS.md`.
- **Don't Dump the Whole Repo**: Point the agent only to relevant files or directories.
- **Summarize Before Switching**: If a session gets too long before finishing, ask the agent to summarize progress and remaining steps, then continue in a new session.
