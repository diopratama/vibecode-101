# Session 01: Starting with a PRD (Product Requirements Document)

![Anatomy of a Good Prompt vs. Vague Prompt](../assets/images/06-anatomy-of-good-prompt.jpg)

The most common mistake in *vibecoding* is asking an AI to write code straight from a one-sentence idea, such as: *"Build an inventory management SaaS with Next.js"*. The result is almost always half-baked features, messy folder structures, and uncontrolled scope creep.

The solution: **always start with a PRD** before touching any code.

---

## Why Does AI Need a PRD?

1. **Locks Down Scope (Prevents Feature Creep)** — Without explicit boundaries (*Non-Goals*), AI often takes the initiative to add unrequested features or dependencies.
2. **Aligns Mental Models** — The PRD acts as a *Single Source of Truth* (SSOT) that can be referenced across every new conversation session.
3. **Simplifies Task Breakdown** — A solid PRD can be broken down directly into small, safe milestones or tickets for an agent to execute.

---

## AI-Friendly PRD Structure

A vibecoding PRD does not need corporate fluff. Focus on details that directly drive technical decisions:

1. **Problem & Goal**: What problem is being solved and what defines success.
2. **Target User & Core Flow**: Who the users are and the step-by-step primary flow from start to finish.
3. **Tech Stack & Constraints**: Languages, frameworks, databases, and libraries that **may** or **may not** be used.
4. **Initial Data Model / Schema**: Core entities and their relationships (concise fields and types are enough).
5. **Functional Requirements (MVP)**: Must-have features with clear *acceptance criteria*.
6. **Non-Goals (Out of Scope)**: Things that are **intentionally excluded** in this phase.
7. **Security & Edge Cases**: Authentication rules, authorization, input validation, and basic error handling.

> Use the [PRD Template](../templates/prd-template.md) to get started right away.

---

## Collaborating with AI to Draft Your PRD

If your idea is still rough, don't write the PRD alone. Use the AI as a *Product & Architecture Partner* first:

### Example PRD Drafting Prompt

```markdown
I want to build [explain your idea briefly in 2-3 sentences].
The target users are [who].

Before writing any code, help me draft a concise, technical PRD:
1. Ask me 5-7 critical clarifying questions (covering user flow, data, auth, and technical constraints).
2. Do not create any code files yet.
3. After I answer, generate a `PRD.md` covering: Goal, Core User Flow, Tech Stack, Data Model, MVP Scope, and Non-Goals.
```

> **Tip**: You can also pair this step with interactive spec-refinement skills from [skills.sh](https://www.skills.sh/)—such as `grill-me` or `grill-with-docs` (`mattpocock/skills`) to surface hidden edge cases, and `domain-modeling` to validate your data entities before implementation.

---

## From PRD to Execution Plan (Task Breakdown)

Once `PRD.md` is approved:

1. **Save it at the project root** (e.g., `docs/PRD.md` or `PRD.md`).
2. **Ask the AI for an Implementation Plan**: Break the PRD into small phases (Phase 1: Setup & Schema, Phase 2: Auth, Phase 3: Core CRUD, etc.).
3. **Execute one phase per session/iteration**: After each phase, verify the app runs and tests pass before moving to the next phase.
4. **Keep the PRD updated**: If decisions change mid-project, update `PRD.md` so future sessions do not rely on stale assumptions.
