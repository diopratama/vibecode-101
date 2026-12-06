# Contributing to Vibecode 101

Thank you for helping improve **Vibecode 101**. Contributions of clearer beginner explanations, real-world prompt examples, security checklists, and example app fixes are welcome.

## Ground Rules
1. **Language**: Keep all documentation, comments, and commit messages in **English**.
2. **Clarity for Beginners**: Prefer plain, concrete language over jargon. Show a real example or prompt wherever possible.
3. **No AI Slop**: Avoid filler prose, duplicated helpers, or unverified claims.
4. **Verify Before Opening a PR**:
   - Check that all Markdown and image links resolve.
   - If you touch `examples/pacman-leaderboard/`, run:
     ```bash
     cd examples/pacman-leaderboard
     npm run typecheck
     npm run lint
     npm test
     npm run build
     npm audit --audit-level=high
     ```

## How to Contribute
1. Fork the repository and create a short-lived branch (`git checkout -b docs/improve-prompt-examples`).
2. Make focused changes and verify locally.
3. Open a Pull Request describing what changed and how you verified it.
