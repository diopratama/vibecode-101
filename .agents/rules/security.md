# Always-On Security Rules

Apply these rules on every prompt when editing code in this repository:

1. **No Hardcoded Secrets**: Never hardcode API keys, tokens, passwords, or fallback secrets (e.g., `process.env.SECRET || "dev-secret"`).
2. **Strict Input Validation**: Validate all external inputs (request bodies, query params, path params) with a strict schema (e.g., Zod) at API boundaries before processing.
3. **Safe DOM Rendering (Anti-XSS)**: Never pass untrusted or user-supplied strings into `innerHTML`, `outerHTML`, `document.write`, or `eval()`. Use `textContent` or safe DOM APIs.
4. **Server-Side Enforcement**: Enforce limits, score/state sanity checks, CORS allowlists, and rate limiting on the server.
5. **Safe Error Handling**: Never leak stack traces, internal paths, or raw error objects in HTTP responses.
6. **Dependency Hygiene**: Verify package names and versions before installation, commit lockfiles, and resolve high/critical `npm audit` findings.
