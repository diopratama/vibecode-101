# Vibecode 101 🚀

Documentation, guides, and best practices for **Vibecoding** in a structured way—minimizing hallucinations (*AI slop*) and keeping AI-generated code production-safe.

Vibecoding is not about throwing a single prompt like *"build me app X"* and blindly copying the output. An effective workflow combines **clear specifications (PRD)**, **context & agent skill engineering**, **verification discipline**, and **code security**.

---

## 📚 Sessions & Modules

| Session | Topic | Summary |
| :--- | :--- | :--- |
| **01** | [Starting with a PRD](docs/01-starting-with-prd.md) | How to write an AI-friendly Product Requirements Document (PRD) to keep architecture and scope under control. |
| **02** | [Agent Skills & Context Management](docs/02-agent-skills-and-context.md) | Leveraging *Agent Skills*, *Project Rules*, MCP servers, and separating planning from execution. |
| **03** | [Reducing Hallucinations & AI Slop](docs/03-anti-hallucination-and-ai-slop.md) | Grounding techniques, small-batch prompting, test-first workflows, and spotting/removing AI slop. |
| **04** | [Securing AI-Generated Code](docs/04-securing-ai-generated-code.md) | Mitigating common AI code vulnerabilities (secrets, slopsquatting, auth bypass, injection) and setting up security gates. |

---

## 🛠️ Ready-to-Use Templates

Copy and adapt these templates into your project:

- [AI-Friendly PRD Template](templates/prd-template.md)
- [Rules / `AGENTS.md` Template](templates/agents-rules-template.md)
- [AI Code Security Review Checklist](templates/security-review-checklist.md)

---

## 🧭 Recommended Vibecoding Workflow

```text
Rough Idea
   │
   ▼
1. PRD & Technical Constraints (Scope, Tech Stack, Non-Goals)
   │
   ▼
2. Context Setup (AGENTS.md / Rules / Skills / MCP)
   │
   ▼
3. Plan Mode (Break PRD into small, measurable tasks)
   │
   ▼
4. Incremental Implementation (1 feature/task -> Test -> Review Diff)
   │
   ▼
5. Security & Quality Gate (Linter, SAST, Dependency Audit, Manual Review)
```

---

## Core Principles

1. **Context is King** — AI output quality is directly proportional to the clarity of the context and constraints you provide.
2. **Small Diffs, Fast Feedback** — Never ask an AI to write 15 files at once. Work in small modules and run tests immediately.
3. **Never Trust Blindly** — Treat AI-generated code like code from a very fast junior developer: always review, test, and audit it for security.
