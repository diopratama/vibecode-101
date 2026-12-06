# Session 05: Common Vibecoding Mistakes vs. Best Practices

Many developers try AI coding by typing a single broad prompt, accepting whatever compiles, and patching bugs in an endless loop. That habit works for a throwaway prototype, then collapses as soon as the app needs real users, tests, or security guarantees.

---

## Workflow Comparison

![Common Prompt-and-Pray mistakes vs. Structured Best Practices](../assets/images/02-mistakes-vs-best-practice.jpg)

```mermaid
flowchart LR
  subgraph Common["Common Workflow (Prompt-and-Pray)"]
    C1["One-line prompt"] --> C2["AI dumps 10+ files"]
    C2 --> C3["Blindly run & paste errors"]
    C3 --> C4["AI adds mocks or skips tests"]
    C4 --> C5["Spaghetti code + hidden vulnerabilities"]
  end

  subgraph Best["Best-Practice Workflow"]
    B1["Draft PRD + Non-Goals"] --> B2["Setup AGENTS.md, Rules & Skills"]
    B2 --> B3["Break into small tasks (Plan)"]
    B3 --> B4["1 task -> Test -> Review diff"]
    B4 --> B5["Lint, SAST, Audit & Quality Gate"]
  end
```

---

## 7 Common Mistakes and Their Fixes

| # | Common Mistake | What Goes Wrong | Best-Practice Fix |
| :--- | :--- | :--- | :--- |
| **1** | **Mega-prompting without a PRD** | The AI invents features, picks conflicting libraries, and scatters logic across ad-hoc folders. | Write a short `PRD.md` with explicit **MVP scope** and **Non-Goals** before creating code ([Session 01](01-starting-with-prd.md)). |
| **2** | **No persistent rules (`AGENTS.md`)** | Every new chat resets conventions. Naming, error formats, and test commands drift across files. | Keep `AGENTS.md` and always-on `.agents/rules/` in the repo root ([Session 02](02-agent-skills-and-context.md)). |
| **3** | **Skipping Plan Mode** | Large multi-file edits hide subtle bugs and make `git diff` unreadable. | Plan first, then execute one small module or endpoint per iteration ([Session 03](03-anti-hallucination-and-ai-slop.md)). |
| **4** | **Blindly installing suggested packages** | Hallucinated package names expose you to *slopsquatting*, and outdated APIs cause runtime crashes. | Check `package.json`, verify packages on npm/PyPI, and ground the agent with current docs ([Session 04](04-securing-ai-generated-code.md)). |
| **5** | **Accepting silent mocks and skipped tests** | The AI returns hardcoded data or weakens assertions so the test suite looks green while the feature is broken. | Ban `TODO`s, silent fallbacks, and `test.skip` in `AGENTS.md`; inspect every test diff yourself. |
| **6** | **Treating security as an afterthought** | AI defaults to `innerHTML`, `CORS: *`, missing rate limits, and fallback secrets (`|| "dev-secret"`). | Enforce always-on security rules, validate all inputs with schemas (e.g., Zod), and run SonarQube + `npm audit` inside the loop. |
| **7** | **Never resetting bloated chats** | Long sessions suffer from *context rot*: the agent forgets earlier constraints and breaks working code. | Commit after each completed task and start a fresh session pointing to `PRD.md` and `AGENTS.md`. |

---

## How to Spot Trouble Early

Stop and reset your approach if you notice any of these signals during a session:

1. **You are pasting the same error three times in a row.** The agent is guessing instead of reading the root cause. Stop, inspect the stack trace, and narrow the prompt to one file.
2. **A single diff touches more than 5 unrelated files.** Revert or split the task into smaller steps.
3. **The agent adds a dependency you never approved.** Reject it unless you have verified the package exists, is maintained, and is necessary.
4. **Tests pass immediately without you checking what they assert.** Read the test file to confirm it exercises real behavior rather than mocking away the function under test.
