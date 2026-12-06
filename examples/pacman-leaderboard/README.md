# Pac-Man + Hardened Leaderboard API

![Live screenshot of Pac-Man game and Hardened Leaderboard running in browser](../../assets/images/08-pacman-live-screenshot.png)

Reference application for [Session 06: End-to-End Vibecoding Example](../../docs/06-end-to-end-example-pacman.md).

## Security Controls Demonstrated
- **Input Validation**: Strict Zod schema on `POST /api/scores` (alphanumeric player name, bounded integer score divisible by 10).
- **XSS Prevention**: Leaderboard rendering uses `textContent` and `createElement` rather than `innerHTML`.
- **HTTP Hardening**: `helmet()` security headers, explicit `CORS_ORIGIN` allowlist, and `16kb` JSON payload limit.
- **Abuse Protection**: `express-rate-limit` on score submissions.
- **Safe Error Handling**: Generic error responses without stack traces.

## Commands
```bash
npm install
npm run dev        # Runs Vite UI (5173) + Express API (3001)
npm run typecheck  # Strict TypeScript check
npm run lint       # ESLint + security rules
npm test           # Vitest unit & integration tests
npm run build      # Production Vite build
npm audit --audit-level=high
```
