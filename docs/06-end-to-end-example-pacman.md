# Session 06: End-to-End Example — Pac-Man + Hardened Leaderboard API

![Live screenshot of Pac-Man game and Hardened Leaderboard running in browser](../assets/images/08-pacman-live-screenshot.png)

![Pac-Man Browser UI connected to Hardened Leaderboard API](../assets/images/05-pacman-architecture.jpg)

This walkthrough applies every practice from Sessions 01–05 to build a real, runnable application in [`examples/pacman-leaderboard`](../examples/pacman-leaderboard/README.md): a playable HTML5 Canvas Pac-Man game backed by a hardened Express Leaderboard API.

---

## Phase 1: Start with a PRD & Threat Model

Before writing a single line of TypeScript, define the scope, non-goals, and security threats.

### Example Prompt
```markdown
Before creating any code files, help me define a concise PRD and threat model for a Pac-Man web game with a top-10 Leaderboard API:
- Tech stack: TypeScript (strict), Vite + HTML5 Canvas, Express, Zod, Helmet, express-rate-limit, Vitest.
- Non-goals: No user accounts, no external database, no multiplayer.
- List the top security risks for a public leaderboard endpoint and how we will mitigate each one.
```

### Key Risks Identified Up Front
- **Stored/DOM XSS via player names**: Reject HTML characters on the server and render names with `textContent` on the client.
- **Fake or malformed scores**: Validate `score` with Zod (`integer`, `0..999990`, divisible by `10`).
- **API spam / DoS**: Add `express-rate-limit` on `POST /api/scores` and cap JSON body size at `16kb`.
- **Overly permissive HTTP defaults**: Add `helmet()`, disable `x-powered-by`, and restrict `cors()` to an explicit origin allowlist.

---

## Phase 2: Set Up Context, Rules, and Skills

Before prompting for implementation, lock in your guardrails:

1. **Always-on rules**: Root [`AGENTS.md`](../AGENTS.md) and [`.agents/rules/security.md`](../.agents/rules/security.md) ensure every prompt enforces strict TypeScript, input validation, `textContent` DOM rendering, and zero hardcoded secrets.
2. **On-demand skills**:
   - `grill-me` (`mattpocock/skills`) to clarify maze rules and edge cases before coding.
   - `addyosmani/agent-skills@security-and-hardening` for secure Express defaults.
   - `getsentry/skills@security-review` to audit diffs before committing.

---

## Phase 3: Build Incrementally with Tests

Split the implementation into three small, verifiable steps instead of one giant prompt.

### Step 1 — Pure Game Engine + Unit Tests
Prompt the agent to implement `src/game/types.ts` and `src/game/engine.ts` without DOM coupling, plus `tests/engine.test.ts` covering:
- Initial state (`lives: 3`, `score: 0`, `status: "playing"`)
- Pellet collection and score increments (`+10`)
- Wall collision blocking
- Power pellet activating frightened mode
- Winning when `remainingPellets` reaches `0`

### Step 2 — Safe Canvas & DOM Renderer
Implement `src/game/renderer.ts`, `src/main.ts`, and `index.html`.
- Notice in `renderLeaderboard()` (`src/game/renderer.ts`), player names are inserted via `nameEl.textContent = entry.name` rather than `innerHTML`, neutralizing XSS even if untrusted data ever reached the client.

### Step 3 — Hardened Leaderboard API + Integration Tests
Implement `src/server/validation.ts`, `src/server/store.ts`, `src/server/app.ts`, and `tests/api.test.ts`:
- `SubmitScoreSchema` enforces `^[A-Za-z0-9_-]+$` (2–16 chars) and integer scores divisible by 10.
- `tests/api.test.ts` explicitly verifies that `<script>alert(1)</script>` and odd/negative scores are rejected with HTTP `400`.

---

## Phase 4: In-Loop Verification & Security Gate

Run the full verification pipeline inside `examples/pacman-leaderboard/` after the final edit:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm audit --audit-level=high
```

For continuous automated enforcement, the repository includes:
- [`sonar-project.properties`](../sonar-project.properties) for SonarQube Cloud or local Docker scanning.
- [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) running typecheck, lint, tests, build, `npm audit`, and the SonarQube Quality Gate on every push and pull request.
