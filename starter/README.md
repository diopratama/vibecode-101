# Vibecode Starter Kit

Copy this `starter/` folder into a brand-new project to start with a clean PRD, house rules (`AGENTS.md`), and always-on security guardrails (`.agents/rules/security.md`).

## Option 1: Let Your AI Set It Up (One-Prompt Bootstrap)

Open your new project folder in your AI coding tool and paste this prompt:

> *"Set up this project using the `starter/` structure from Vibecode 101: create `PRD.md`, `AGENTS.md`, and `.agents/rules/security.md`. Then ask me 5 clarifying questions about my app idea before writing any code, and update `PRD.md` with my answers."*

## Option 2: Copy Manually

```bash
cp starter/PRD.md /path/to/your-project/PRD.md
cp starter/AGENTS.md /path/to/your-project/AGENTS.md
mkdir -p /path/to/your-project/.agents/rules
cp starter/.agents/rules/security.md /path/to/your-project/.agents/rules/security.md
```

## Included Files
- [`PRD.md`](PRD.md) — 1-page plan template (Goal, MVP Scope, Non-Goals, Security).
- [`AGENTS.md`](AGENTS.md) — Always-on quality, anti-slop, and verification rules.
- [`.agents/rules/security.md`](.agents/rules/security.md) — Baseline security guardrails for every prompt.
