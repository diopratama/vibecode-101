# Session 03: Reducing Hallucinations & AI Slop

![Small-Batch Loop vs. Giant Dump](../assets/images/07-small-batch-loop.jpg)

**AI Slop** in software engineering refers to code that looks neat at a glance but hides serious issues: duplicated functions, *over-engineering*, noisy comments that explain nothing, silent *mocks/placeholders*, or calls to APIs/libraries that do not exist (hallucinations).

---

## 1. Spotting AI Slop & Hallucinations

Watch out for these warning signs when reviewing AI-generated code:

- **Fictional Packages / Methods**: The AI imports a function or config option that doesn't exist in your installed library version.
- **Silent Fallback / Fake Implementation**: The AI leaves `// TODO: implement later` or returns *hardcoded/mock* data so tests appear to pass.
- **Logic Duplication (*Copy-Paste*)**: Instead of reusing an existing helper in the repo, the AI writes a similar function across 3 different files.
- **Over-Abstraction**: Creating 5 *interface/factory/wrapper* files for a simple feature that only needs 1 function.
- **Deleting or Relaxing Tests**: When a test fails, the AI weakens the *assertion* or adds `skip` to make the suite green.
- **Noisy Comments**: Line-by-line narration like `// Increment counter by 1` above `i++`.

---

## 2. Practical Techniques to Reduce Hallucinations

### A. Grounding in Real Code & Docs
- **Read before editing**: Instruct the agent to always search and read related files in the repo before writing new code so it follows existing patterns and helpers.
- **Use version-specific docs**: For fast-changing libraries, provide official doc links, `llms.txt`, or a docs MCP so the AI doesn't rely on outdated training memory.
- **Check `package.json` / `requirements.txt` / `go.mod`**: Ensure the AI knows the exact versions of installed dependencies.

### B. Work in Small Batches (*Small Diffs*)
- Never ask: *"Build the entire auth module, dashboard, and billing system now"*.
- Break it down: *"Create the user schema -> run migration -> build register endpoint + unit test -> review diff"*.
- Smaller *diffs* make it much easier to catch mistakes early before they compound.

### C. Test-Driven Vibecoding (TDD)
One of the strongest defenses against hallucinations is **verified tests**:
1. Ask the AI to write test cases based on the PRD's *acceptance criteria* (including *edge cases*).
2. Confirm the tests initially fail (*red*).
3. Ask the AI to write minimal implementation code until the tests pass (*green*).
4. **Mandatory**: Inspect the test file yourself! Ensure the AI didn't game the test with excessive *mocks* or weak *assertions*.

### D. Strictly Ban "Pretend Completion"
Add explicit rules in `AGENTS.md`:
- No `TODO`s, placeholders, or dummy data in production code paths.
- Never `skip` or weaken failing tests without explicit approval.
- If blocked or an API is missing, the agent must **stop and report** rather than inventing a workaround.

---

## 3. The 2-Minute Pre-Commit Review Routine

Before accepting changes from an agent, do a quick check on `git diff`:

1. **Are there any unrequested new files or dependencies?**
2. **Is there any duplication with existing helpers?**
3. **Does error handling actually handle errors, or is it an empty `catch (e) {}`?**
4. **Were all tests and linters actually run *after* the final edit?**
