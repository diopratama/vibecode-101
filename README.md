# Vibecode 101: A Practical Guide for Everyday Builders

![Beginner Friendly](https://img.shields.io/badge/Audience-Non--Developers_%26_Builders-2563eb?style=flat-square)
![Tests](https://img.shields.io/badge/Example_Tests-9%2F9_Passing-16a34a?style=flat-square)
![Security Audit](https://img.shields.io/badge/npm_audit-0_vulnerabilities-16a34a?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-2563eb?style=flat-square)

![Architect guiding AI builder with a PRD and Rules](assets/images/01-architect-and-builder.jpg)

You do not need to be a software engineer to build useful apps with AI. Think of yourself as the **architect and project manager**, and the AI as a **very fast builder**. If you give vague instructions, the builder guesses—and guesses lead to broken features, messy layouts, and security holes.

This guide walks you through vibecoding from start to finish in plain English: **first, what usually goes wrong**, and **second, the step-by-step workflow to get safe, working results**.

---

## Table of Contents

### In This Guide
1. [Quick Start: Your First 5 Minutes](#quick-start-your-first-5-minutes)
2. [Part 1: Common Mistakes (Why Most AI-Built Apps Break)](#part-1-common-mistakes-why-most-ai-built-apps-break)
3. [Part 2: The Best-Practice Workflow (Step by Step)](#part-2-the-best-practice-workflow-step-by-step)
   - [Step 1: Start with a Simple Plan (PRD)](#step-1-start-with-a-simple-plan-prd)
   - [Step 2: Set Ground Rules & Pick Helper Skills](#step-2-set-ground-rules--pick-helper-skills)
   - [Step 3: Build One Small Piece at a Time & Verify](#step-3-build-one-small-piece-at-a-time--verify)
   - [Step 4: Protect Your App Before Sharing It](#step-4-protect-your-app-before-sharing-it)
   - [Emergency Prompts When You Get Stuck](#emergency-prompts-when-you-get-stuck)
4. [Part 3: Real Example — Pac-Man + Leaderboard](#part-3-real-example--pac-man--leaderboard)
5. [Quick Glossary (Plain English)](#quick-glossary-plain-english)
6. [Deep-Dive Guides & Templates](#deep-dive-guides--templates)
7. [Contributing & License](#contributing--license)

### What Is Inside This Repository

| Folder / File | What It Gives You |
| :--- | :--- |
| [`starter/`](starter/README.md) | Copy-paste starter kit (`PRD.md`, `AGENTS.md`, `.agents/rules/security.md`) with a 1-prompt setup. |
| [`tools/`](tools/prompt-builder.html) | Interactive [Prompt & PRD Builder](https://diopratama.github.io/vibecode-101/) running live on GitHub Pages. |
| [`docs/`](docs/01-starting-with-prd.md) | 7 step-by-step guides covering PRDs, `skills.sh`, anti-slop, SonarQube security, and code diffs. |
| [`templates/`](templates/prd-template.md) | Reusable PRD, `AGENTS.md`, and Security Review Checklist templates. |
| [`examples/pacman-leaderboard/`](examples/pacman-leaderboard/README.md) | Working Pac-Man game + hardened Express API with 9 automated tests and 0 audit vulnerabilities. |
| [`assets/images/`](assets/images/01-architect-and-builder.jpg) | Visual diagrams and a live screenshot of the Pac-Man example app. |

---

## Quick Start: Your First 5 Minutes

If this is your first time building an app with AI, do these three things before typing your first feature request:

1. **Open an empty project folder** in your AI coding tool (such as Antigravity, Cursor, Claude Code, or Windsurf).
2. **Copy the [`starter/`](starter/README.md) kit** into your project folder (`PRD.md`, `AGENTS.md`, and `.agents/rules/security.md`)—or paste this one-line prompt into your AI:
   > *"Set up this project using the `starter/` structure from Vibecode 101: create `PRD.md`, `AGENTS.md`, and `.agents/rules/security.md`. Then ask me 5 clarifying questions about my app idea before writing any code."*
3. **Or generate your first prompt visually** using the interactive [Prompt & PRD Builder](https://diopratama.github.io/vibecode-101/) (runs directly in your browser).
4. **Add a few starter helper skills** from [skills.sh](https://www.skills.sh/) (see the Starter Skill Pack in Step 2 below).

---

## Part 1: Common Mistakes (Why Most AI-Built Apps Break)

![Common Prompt-and-Pray mistakes vs. Structured Best Practices](assets/images/02-mistakes-vs-best-practice.jpg)

Most beginners start vibecoding the exact same way—and hit the same walls. Here are the five most common mistakes and what happens when you make them.

### Mistake 1: Asking for the Whole App in One Giant Prompt

**What people usually type (Bad Prompt):**
> *"Build me a Pac-Man game with user accounts, a global leaderboard, sound effects, mobile controls, and an admin dashboard. Make it look modern."*

**What goes wrong:**
The AI tries to guess every detail at once and dumps 10+ half-finished files. Buttons do not connect to anything, features clash, and fixing one thing breaks two others.

---

### Mistake 2: Skipping Ground Rules

**What people usually type (Bad Prompt):**
> *"Add a new high-score page."* (with no rules file in the project)

**What goes wrong:**
Every time you start a new chat, the AI forgets how your app is organized. It invents new folders, changes naming styles, or installs random tools you never asked for.

---

### Mistake 3: Accepting Code Without Testing It

**What people usually type (Bad Prompt):**
> *"The score saving isn't working. Fix it."* -> (User copies the reply without checking how it was fixed)

**What goes wrong:**
To make an error go away quickly, AI sometimes inserts fake placeholder data, hides error messages, or skips broken checks. Your app looks fine on the surface, then fails when real people use it.

---

### Mistake 4: Blindly Installing Every Tool the AI Suggests

**What people usually type (Bad Prompt):**
> *"Sure, install whatever packages you need to make this work."*

**What goes wrong:**
AI can invent package names that do not exist (hallucinations) or pick outdated tools. Worse, attackers sometimes register fake package names with harmful code waiting for someone to install them.

---

### Mistake 5: Ignoring Security Until the End

**What people usually type (Bad Prompt):**
> *"Make a form where players type their name and save their score to the server."*

**What goes wrong:**
By default, AI aims to make things *work fast*, not *stay safe*. Without explicit instructions, it often leaves doors open: anyone can submit fake scores (`-9999` or `999999999`), spam your server, or type malicious `<script>` tags into a name field that run in other users' browsers.

---

## Part 2: The Best-Practice Workflow (Step by Step)

Follow these four steps in order. Each step keeps the AI focused, honest, and safe.

```text
1. Write a Simple Plan (PRD)
        │
        ▼
2. Set Ground Rules & Pick Helper Skills
        │
        ▼
3. Build One Small Piece at a Time + Check It Works
        │
        ▼
4. Run a Security & Quality Check Before Sharing
```

---

### Step 1: Start with a Simple Plan (PRD)

![Anatomy of a Good Prompt vs. Vague Prompt](assets/images/06-anatomy-of-good-prompt.jpg)

Before asking for any code, describe what you want in a short **Product Requirements Document (PRD)**. A good PRD answers four questions:
1. Who is this for, and what should it do?
2. What is the **smallest working version** (MVP) we should build first?
3. What are we **explicitly NOT building** right now (Non-Goals)?
4. What could go wrong (abuse, bad inputs, privacy)?

> [!TIP]
> **What to type instead (Good Prompt):**
> *"I want to build a browser-based Pac-Man game with a top-10 leaderboard. Before writing any code, ask me 5 clarifying questions about the gameplay, score rules, and what we should leave out of version 1. Then help me write a short `PRD.md` file."*

See [Session 01: Starting with a PRD](docs/01-starting-with-prd.md) and the [PRD Template](templates/prd-template.md).

---

### Step 2: Set Ground Rules & Pick Helper Skills

![PRD, AGENTS.md Rules, and Agent Skills working together](assets/images/03-prd-rules-skills.jpg)

Once you have a plan, give the AI permanent house rules and specialized helpers:

- **House Rules (`AGENTS.md` and `.agents/rules/`)**: Short rules stored in your project folder that apply to *every* prompt—such as "never hardcode passwords or API keys," "always check inputs on the server," and "never leave fake placeholder data."
- **Helper Skills (`SKILL.md`)**: Focused checklists the AI loads when doing a specific job (like designing UI, planning, or reviewing security). You can browse and install verified skills from [skills.sh](https://www.skills.sh/).

#### Starter Skill Pack from `skills.sh`

You do not need to memorize terminal commands—you can ask your AI to run these for you, or paste them into your terminal:

| When You Need Help With... | Skill (`owner/repo`) | Install Command |
| :--- | :--- | :--- |
| **Clarifying an unclear idea** | `mattpocock/skills` (`grill-me`) | `npx skills add mattpocock/skills@grill-me` |
| **Finding more skills on demand** | `vercel-labs/skills` (`find-skills`) | `npx skills add vercel-labs/skills@find-skills` |
| **Designing clean, non-generic screens** | `anthropics/skills` (`frontend-design`) | `npx skills add anthropics/skills@frontend-design` |
| **Polishing visual taste & layout** | `uizze.sh` (`ui-taste`) | `npx skills add uizze.sh@ui-taste` |
| **Finding why something is broken** | `mattpocock/skills` (`diagnosing-bugs`) | `npx skills add mattpocock/skills@diagnosing-bugs` |
| **Checking the live app in a browser** | `vercel-labs/agent-browser` (`agent-browser`) | `npx skills add vercel-labs/agent-browser` |
| **Writing safe code by default** | `addyosmani/agent-skills` (`security-and-hardening`) | `npx skills add addyosmani/agent-skills@security-and-hardening` |
| **Reviewing changes for security flaws** | `getsentry/skills` (`security-review`) | `npx skills add getsentry/skills@security-review` |

> **Beginner Tip:** Always check a skill's safety rating on [`skills.sh/audits`](https://www.skills.sh/audits) before installing it. If you prefer not to touch the terminal, tell your AI: *"Check `skills.sh/audits` for `mattpocock/skills@grill-me` and install it for this project."*

**What to type instead (Good Prompt):**
> *"Read `PRD.md` and `AGENTS.md`. Before we start coding, use the `grill-me` approach to check if any game rules or edge cases are still unclear, then propose a 3-step build plan."*

See [Session 02: Agent Skills & Context Management](docs/02-agent-skills-and-context.md) and the [`AGENTS.md` Template](templates/agents-rules-template.md).

---

### Step 3: Build One Small Piece at a Time & Verify

![Small-Batch Loop vs. Giant Dump](assets/images/07-small-batch-loop.jpg)

Never ask for the whole app at once. Build one small piece, run automated checks on it, and inspect what changed before moving on.

> [!TIP]
> **What to type instead (Good Prompt):**
> *"Let's build Step 1 only: the Pac-Man movement and pellet scoring logic, without the UI yet. Write automated tests covering wall collisions, eating pellets, and winning the game. Run the tests and show me the exact results."*

**How to keep AI honest (Anti-Slop Check):**
- Ask the AI to explain *what* it changed in plain words.
- Make sure tests actually test real behavior instead of skipping checks.
- Once one feature works, start a **fresh chat** for the next feature so the AI does not get confused by a long conversation history.

See [Session 03: Reducing Hallucinations & AI Slop](docs/03-anti-hallucination-and-ai-slop.md).

---

### Step 4: Protect Your App Before Sharing It

![Security verification pipeline from AI code to Safe to Ship](assets/images/04-security-gate-loop.jpg)

Even when an app looks and plays great, run a security check before putting it online:

1. **Always-on rules**: Keep basic security guardrails in `.agents/rules/security.md` so the AI applies them automatically.
2. **Automated check inside your coding loop**: Use a security scanner like **SonarQube** (via the SonarQube plugin in your IDE, or SonarCloud / local Docker) to catch bugs, vulnerabilities, and leaked secrets automatically.
3. **Check third-party add-ons**: Before installing any community skill, check its safety rating on [skills.sh/audits](https://www.skills.sh/audits). Before installing code packages, run `npm audit`.

**What to type instead (Good Prompt):**
> *"Review our leaderboard endpoint and UI for security issues: make sure player names cannot inject HTML/scripts, reject invalid or negative scores on the server, add rate limiting so nobody can spam the API, and verify everything with tests and SonarQube."*

See [Session 04: Securing AI-Generated Code](docs/04-securing-ai-generated-code.md) and the [Security Review Checklist](templates/security-review-checklist.md).

---

### Emergency Prompts When You Get Stuck

> [!WARNING]
> When you hit a wall, do not keep pasting the same error message over and over. Use one of these reset prompts:

- **When the AI keeps repeating the same bug:**
  > *"Stop editing code for a moment. Read the full error message, explain the root cause in plain English, and propose a minimal fix before touching any file."*
- **When the chat gets too long and the AI starts forgetting rules:**
  > *"Summarize what we have built so far, what is still left in `PRD.md`, and the exact next step so I can continue cleanly in a new chat."*
- **When a new change breaks an existing feature:**
  > *"Undo the last change that broke [feature name], explain why it broke, and rebuild it in smaller steps with a test first."*

---

## Part 3: Real Example — Pac-Man + Leaderboard

![Live screenshot of Pac-Man game and Hardened Leaderboard running in browser](assets/images/08-pacman-live-screenshot.png)

![Pac-Man Browser UI connected to Hardened Leaderboard API](assets/images/05-pacman-architecture.jpg)

This repository includes a complete, working example built with the exact workflow above in [`examples/pacman-leaderboard`](examples/pacman-leaderboard/README.md):

1. **Plan first**: Defined the Pac-Man maze, scoring rules, and non-goals (no login or external database needed for v1) in [PRD.md](PRD.md).
2. **Rules & Security**: Added [AGENTS.md](AGENTS.md) and [.agents/rules/security.md](.agents/rules/security.md) so the AI validates player names (`2-16` safe characters), requires scores to be multiples of `10`, limits submission speed, and displays names safely without `innerHTML`.
3. **Verified with real checks**: Separated the game rules (`src/game/engine.ts`) from the screen drawing (`src/game/renderer.ts`) and server (`src/server/app.ts`), backed by 9 automated tests (`npm test`), strict type checks, linting, and `npm audit` (0 vulnerabilities).

**Try it yourself:**
```bash
cd examples/pacman-leaderboard
npm install
npm run dev
```
Then open `http://localhost:5173` in your browser to play Pac-Man and test the leaderboard.

Read the full step-by-step story in [Session 06: End-to-End Example — Pac-Man + Leaderboard API](docs/06-end-to-end-example-pacman.md).

---

## Quick Glossary (Plain English)

| Term | What It Means |
| :--- | :--- |
| **PRD** | A short 1-page plan explaining what you are building and what you are skipping for now. |
| **Hallucination** | When AI confidently invents something fake, like a non-existent tool or file. |
| **AI Slop** | Code that looks neat at a glance but contains hidden shortcuts, duplicated work, or fake placeholders. |
| **XSS (Cross-Site Scripting)** | A bug where someone types code (like `<script>`) into a name or comment box and it runs in other users' browsers. |
| **Rate Limiting** | Putting a speed limit on your server so one person or bot cannot flood it with requests. |
| **Quality Gate** | An automated pass/fail check (tests, security scan, SonarQube) that blocks broken or unsafe code from going live. |

---

## Deep-Dive Guides & Templates

Once you are comfortable with the workflow above, explore the detailed modules and copyable templates:

| Resource | What Is Inside |
| :--- | :--- |
| [01 — Starting with a PRD](docs/01-starting-with-prd.md) | How to draft an AI-friendly spec and break it into tasks. |
| [02 — Agent Skills & Context](docs/02-agent-skills-and-context.md) | How Rules, Skills, MCP servers, and `skills.sh` work together. |
| [03 — Anti-Hallucination & AI Slop](docs/03-anti-hallucination-and-ai-slop.md) | Grounding techniques, test-first habits, and a 2-minute diff review. |
| [04 — Securing AI-Generated Code](docs/04-securing-ai-generated-code.md) | Preventing leaks, injection, slopsquatting, plus SonarQube setup. |
| [05 — Common Mistakes vs. Best Practices](docs/05-common-mistakes-vs-best-practices.md) | Detailed comparison diagram and warning signs to watch for. |
| [06 — End-to-End Example: Pac-Man](docs/06-end-to-end-example-pacman.md) | Full walkthrough of building [`examples/pacman-leaderboard`](examples/pacman-leaderboard/README.md). |
| [07 — Before vs. After: Real Secure Code](docs/07-before-vs-after-secure-code.md) | Side-by-side comparison of unsafe AI output vs. hardened code. |
| [Starter Kit](starter/README.md) | Ready-to-copy `PRD.md`, `AGENTS.md`, and `.agents/rules/security.md` with a 1-prompt setup. |
| [Interactive Prompt & PRD Builder](https://diopratama.github.io/vibecode-101/) | Browser tool to assemble your first structured prompt and `PRD.md` (source: [`tools/prompt-builder.html`](tools/prompt-builder.html)). |
| [Templates](templates/prd-template.md) | Copyable [PRD](templates/prd-template.md), [`AGENTS.md`](templates/agents-rules-template.md), and [Security Checklist](templates/security-review-checklist.md). |

---

## Contributing & License

- Contributions are welcome—see [CONTRIBUTING.md](CONTRIBUTING.md).
- Released under the [MIT License](LICENSE).
