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

## 2. Shift-Left Security: Preventive Skills & In-Loop Verification

![Security verification pipeline from AI code to Safe to Ship](../assets/images/04-security-gate-loop.jpg)

To minimize security findings *before* code ever reaches CI/CD security gates, combine **preventive skills & always-on rules** while AI writes code with **deterministic automated verification** inside the coding loop.

### A. Local Security Skills & Always-On Workspace Rules
- **On-Demand Security Audit Skills**: If your workspace includes a local security skill (e.g., `.agents/skills/security-engineer/SKILL.md`), invoke it mid-session or after implementing a feature to audit OWASP Top 10 risks (SQLi, XSS, CSRF, IDOR, SSRF, hardcoded secrets), `Dockerfile`, `docker-compose`, CI/CD configs, CORS, and rate limiting.
- **Always-On Workspace Rules (`.agents/rules/` or `AGENTS.md`)**: Because skills are loaded *on-demand*, keep core security guardrails in your always-active rules so they apply to **every single prompt**—such as banning hardcoded secrets, requiring schema validation at API boundaries, and enforcing server-side ownership checks (anti-IDOR).

### B. Recommended Security Skills from `skills.sh`
Running `npx skills find security` surfaces high-signal skills to prevent vulnerable patterns from the start:

| Skill (`owner/repo`) | Install Command | Focus |
| :--- | :--- | :--- |
| `addyosmani/agent-skills@security-and-hardening` | `npx skills add addyosmani/agent-skills@security-and-hardening` | Secure-by-default patterns and hardening while coding with AI. |
| `openai/skills@security-best-practices` | `npx skills add openai/skills@security-best-practices` | General secure coding rules to steer AI away from vulnerable patterns. |
| `getsentry/skills@security-review` | `npx skills add getsentry/skills@security-review` | Structured security review of code changes and diffs. |
| `openai/skills@security-threat-model` | `npx skills add openai/skills@security-threat-model` | Threat modeling before building complex or high-risk features. |

---

## 3. Deterministic Security Gate Inside the Agent Loop (SonarQube)

For deterministic checks directly inside the agent's coding loop (acting like an automated local security gate), integrate **SonarQube** to catch bugs, vulnerabilities, and leaked secrets before a task is marked complete.

### Option 1: Via SonarQube Plugin in Your IDE / Agent (During Vibecoding)
1. Install the **SonarQube** plugin from your IDE/agent **Plugins Manager**.
2. Connect your SonarQube account or token in the plugin settings if prompted.
3. During vibecoding, instruct the agent to verify its work (e.g., *"Check security and code quality using SonarQube"*). The agent runs deterministic checks for bugs, vulnerabilities, and leaked secrets before finishing the task.

### Option 2: Project & CI/CD Setup (Cloud or Local Docker + Quality Gate)

**1. Choose Your Instance:**
- **SonarQube Cloud (`sonarcloud.io`)**: Sign in with GitHub/GitLab/Bitbucket (free for open-source repositories), import your repo, and generate a **Project Token**.
- **Local Server (Docker)**:
  ```bash
  docker run -d --name sonarqube \
    -p 9000:9000 \
    -e SONAR_SEARCH_JAVAADDITIONALOPTS="-Dnode.store.allow_mmap=false" \
    sonarqube:lts
  ```
  Open `http://localhost:9000` (default initial login: `admin` / `admin`), create a project manually, and generate a **Project Token**.

**2. Add `sonar-project.properties` at the Repository Root:**
```properties
sonar.projectKey=your-project-name
sonar.projectName=Your Project Name
# sonar.organization=your-org   # required when using SonarQube Cloud
sonar.sources=.
sonar.exclusions=**/node_modules/**,**/dist/**,**/*.spec.ts
sonar.sourceEncoding=UTF-8
```

**3. Run the Scan (Local or CI/CD):**
- **Local (via `sonar-scanner` CLI)**:
  ```bash
  sonar-scanner \
    -Dsonar.token="$SONAR_TOKEN" \
    -Dsonar.host.url="http://localhost:9000"
  ```
- **Automated in GitHub Actions**: Store `SONAR_TOKEN` in Repository Secrets, then run `SonarSource/sonarcloud-github-action@master` (or `sonarqube-scan-action` for a self-hosted/local server) on every `push` and `pull_request`.

**4. Enforce the Quality Gate:**
Enable a **Quality Gate** so that any Security Hotspot, Vulnerability, or Bug above your threshold fails the check and automatically blocks PR merges or deployments.

---

## 4. Defense-in-Depth Layers

Don't rely solely on human eyes or prompts. Combine automated and manual controls:

1. **Prompt & Rules Level**:
   Embed baseline security rules in `AGENTS.md` / `.agents/rules/` (mandatory input validation, no *hardcoded secrets*, server-side auth checks on every route).
2. **Static Analysis & Linters (SAST)**:
   - Use SonarQube, ESLint security rules, Semgrep, Bandit (Python), or Gosec (Go).
   - Enable *secret scanning* (e.g., `gitleaks` or GitHub Secret Scanning) in *pre-commit hooks* and CI.
3. **Dependency Audits**:
   - Run `npm audit`, `pip-audit`, or Dependabot regularly.
   - Always commit *lockfiles* (`package-lock.json`, `pnpm-lock.yaml`, `uv.lock`).
4. **AI-Assisted Security Review (Second Opinion)**:
   - In a clean, separate session, ask an agent acting as a *Security Auditor* (or using `getsentry/skills@security-review`) to review `git diff` specifically for OWASP Top 10 flaws.
5. **Human-in-the-Loop (Final Gate)**:
   - Never deploy sensitive code (Auth, Payments, Webhooks, File Uploads, Admin Roles) without reading the diff line by line yourself.

---

## 5. Pre-Merge / Pre-Deploy Checklist

Use the [Security Review Checklist](../templates/security-review-checklist.md) whenever finishing a critical feature or preparing for production.
