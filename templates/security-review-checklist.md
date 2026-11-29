# AI Code Security Review Checklist

Use this checklist before merging or deploying AI-generated code.

## 1. Secrets & Configuration
- [ ] No API keys, passwords, tokens, or fallback secrets are hardcoded in the codebase.
- [ ] `.env` files and local credentials are listed in `.gitignore`.
- [ ] The application fails fast if required environment variables are missing.
- [ ] CORS, cookies (`HttpOnly`, `Secure`, `SameSite`), and security headers are not overly permissive (`*`).

## 2. Authentication & Authorization
- [ ] Every sensitive endpoint/route verifies a valid session/token on the server.
- [ ] Resource ownership is always checked on the server (preventing IDOR — user A cannot access/modify user B's data).
- [ ] Role/admin checks are enforced in the backend, not just by hiding UI elements.

## 3. Input Validation & Injection
- [ ] All inputs from request bodies, query params, path params, and webhooks are validated with strict schemas.
- [ ] No string interpolation in SQL queries (use ORM / parameterized queries).
- [ ] No `eval()`, `new Function()`, or shell execution with unvalidated user input.
- [ ] Dynamic HTML rendering is protected against XSS (avoid `dangerouslySetInnerHTML` without sanitization such as DOMPurify).

## 4. Dependencies & Supply Chain
- [ ] Every new package suggested by AI has been verified for existence, reputation, and official repository (anti-*slopsquatting*).
- [ ] Third-party Agent Skills were checked on [`skills.sh/audits`](https://www.skills.sh/audits) (Gen, Socket, Snyk) and their `SKILL.md` / scripts were reviewed before installation.
- [ ] Lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `uv.lock`, etc.) are updated and committed.
- [ ] Dependency audits (`npm audit`, `pip-audit`, etc.) and SAST/linters pass with no critical findings.

## 5. Error Handling & Logging
- [ ] Error responses sent to clients do not leak stack traces, database queries, or internal server details.
- [ ] Logs do not record passwords, session tokens, or sensitive PII.
