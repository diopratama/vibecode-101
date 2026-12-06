# Session 02: Agent Skills, Rules & Context Management

![PRD, AGENTS.md Rules, and Agent Skills working together](../assets/images/03-prd-rules-skills.jpg)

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

## 3. Discovering & Installing Skills with `skills.sh`

Instead of writing every skill from scratch, you can browse and install community and official skills from **[The Agent Skills Directory (`skills.sh`)](https://www.skills.sh/)** using the open-source `skills` CLI:

```bash
# Search for skills by keyword
npx skills find <query>

# Install a skill from GitHub
npx skills add <owner/repo>

# List locally installed skills
npx skills ls
```

### Recommended `skills.sh` Skills for Vibecoding

| Workflow Stage | Skill (`owner/repo`) | What It Helps With |
| :--- | :--- | :--- |
| **Discovery** | `find-skills` (`vercel-labs/skills`) | Lets your agent search and discover relevant skills on demand. |
| **PRD & Design** | `grill-me` (`mattpocock/skills`) | Interviews you relentlessly to resolve ambiguous requirements and edge cases before coding. |
| **Docs Grounding** | `grill-with-docs` (`mattpocock/skills`) | Stress-tests your plan and design decisions against real documentation. |
| **Architecture** | `domain-modeling` / `codebase-design` (`mattpocock/skills`) | Structures domain entities and module boundaries cleanly before implementation. |
| **Frontend & UI** | `frontend-design` (`anthropics/skills`), `ui-taste` (`uizze.sh`) | Produces polished, cohesive UI and avoids generic AI-looking layouts. |
| **Verification** | `agent-browser` (`vercel-labs/agent-browser`) | Automates real browser checks to verify rendered UI and catch runtime errors. |
| **Security** | `addyosmani/agent-skills@security-and-hardening`, `openai/skills@security-best-practices`, `getsentry/skills@security-review`, `openai/skills@security-threat-model` | Enforces secure-by-default coding, threat modeling, and structured security reviews (see [Session 04](04-securing-ai-generated-code.md)). |
| **Debugging** | `diagnosing-bugs` / `triage` (`mattpocock/skills`) | Guides systematic root-cause debugging instead of random trial-and-error edits. |

> **Tip**: Check [`skills.sh/official`](https://www.skills.sh/official) for skills maintained directly by technology makers (such as `anthropics/skills`, `vercel-labs/agent-skills`, and `auth0/agent-skills`), and [`skills.sh/packs`](https://www.skills.sh/packs) for curated bundles. Always check [`skills.sh/audits`](https://www.skills.sh/audits) before installing third-party skills.

---

## 4. Best Practices for Writing `AGENTS.md` / Rules

Your root rules file (`AGENTS.md` or IDE rules) should be **concise, specific, and verifiable**. Avoid long essays—they waste *context window* budget.

Include at least these 5 essentials:
1. **Tech Stack & Versions**: e.g., *"Node 22, TypeScript strict, Next.js App Router, Prisma"*.
2. **Key Commands**: How to run dev server, tests, lint, and build (`npm test`, `npm run lint`).
3. **Directory Structure**: Where business logic, UI components, and tests live.
4. **Strict Guardrails**: e.g., *"Do not install new packages without approval"*, *"Do not edit old migrations"*, *"Never hardcode API keys"*.
5. **Definition of Done**: New code is only complete when `typecheck` and `test` pass.

> See the [`AGENTS.md` Template](../templates/agents-rules-template.md) for a ready-to-use starting point.

---

## 5. Context Hygiene (Keeping Context Healthy)

The longer a single conversation runs, the higher the risk of the agent losing focus (*context rot*).

- **1 Feature / 1 Issue = 1 Session**: Once a feature is done and committed, start a fresh session referencing `PRD.md` and `AGENTS.md`.
- **Don't Dump the Whole Repo**: Point the agent only to relevant files or directories.
- **Summarize Before Switching**: If a session gets too long before finishing, ask the agent to summarize progress and remaining steps, then continue in a new session.
