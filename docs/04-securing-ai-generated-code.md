# Session 04: Securing AI-Generated Code

AI models are optimized to make code **work quickly**, not to make it **secure by default**. Without proper guardrails and audits, *vibecoded* apps frequently ship with classic security flaws and *supply chain* risks.

---

## 1. Most Common Security Risks in AI Code

### A. Secret & Credential Leaks
- AI sometimes writes sample API keys, fallback JWT secrets (`process.env.JWT_SECRET || "secret123"`), or forgets to keep `.env` in `.gitignore`.
- **Mitigation**: Enforce *fail-fast* errors if required *environment variables* are missing. Never allow fallback secrets in code.

### B. Broken Access Control (IDOR & Missing Auth)
- AI often writes CRUD endpoints that check *"is the user logged in?"* while forgetting *"does this record belong to this user?"* (Insecure Direct Object Reference / IDOR).
- **Mitigation**: Always verify resource ownership (`where: { id, userId: currentUser.id }`) on the server, never just by hiding UI buttons.

### C. Injection (SQLi, XSS, Command Injection)
- AI may construct SQL queries or shell commands using *string interpolation* (`` `SELECT * FROM users WHERE id = ${id}` `` or `exec("ls " + input)`).
- **Mitigation**: Enforce *parameterized queries* / ORM usage, avoid `dangerouslySetInnerHTML` or `eval()`, and validate every API input with strict schemas (Zod, Pydantic, Joi).

### D. Slopsquatting & Untrusted Agent Skills (Supply Chain)
- If an AI hallucinates a package name that doesn't exist, attackers can register that exact name on npm/PyPI with malicious code.
- Similarly, third-party Agent Skills (`SKILL.md` or bundled scripts) can introduce prompt injection or unsafe commands if installed blindly.
- **Mitigation**: Always manually verify every new package before running `npm install` or `pip install` (check download counts, maintainers, and official repo). For Agent Skills, check [`skills.sh/audits`](https://www.skills.sh/audits) (which aggregates **Gen Agent Trust Hub**, **Socket**, and **Snyk** security checks) and inspect `SKILL.md` before installing.

### E. Overly Permissive Defaults
- Common examples: `CORS: *`, missing rate limits, cookies without `HttpOnly` / `Secure` / `SameSite`, or file uploads without type and size validation.

---

## 2. Defense-in-Depth Layers

Don't rely solely on human eyes or prompts. Combine automated and manual controls:

1. **Prompt & Rules Level**:
   Embed baseline security rules in `AGENTS.md` (mandatory input validation, no *hardcoded secrets*, server-side auth checks on every route).
2. **Static Analysis & Linters (SAST)**:
   - Use ESLint security rules, Semgrep, Bandit (Python), or Gosec (Go).
   - Enable *secret scanning* (e.g., `gitleaks` or GitHub Secret Scanning) in *pre-commit hooks* and CI.
3. **Dependency Audits**:
   - Run `npm audit`, `pip-audit`, or Dependabot regularly.
   - Always commit *lockfiles* (`package-lock.json`, `pnpm-lock.yaml`, `uv.lock`).
4. **AI-Assisted Security Review (Second Opinion)**:
   - In a clean, separate session, ask an agent acting as a *Security Auditor* to review `git diff` specifically for OWASP Top 10 flaws.
5. **Human-in-the-Loop (Final Gate)**:
   - Never deploy sensitive code (Auth, Payments, Webhooks, File Uploads, Admin Roles) without reading the diff line by line yourself.

---

## 3. Pre-Merge / Pre-Deploy Checklist

Use the [Security Review Checklist](../templates/security-review-checklist.md) whenever finishing a critical feature or preparing for production.
