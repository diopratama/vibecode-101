# Session 07: Before vs. After — Real Secure Code Comparison

Why do rules in `AGENTS.md` and `.agents/rules/security.md` matter? Below is a side-by-side look at what an AI writes when you give a vague prompt ("Prompt-and-Pray") versus what it produces under structured vibecoding rules in [`examples/pacman-leaderboard`](../examples/pacman-leaderboard/README.md).

---

## 1. Displaying Player Names (XSS Prevention)

### Before (Common AI Output Without Rules)
```ts
// Vulnerable: injects raw player name as HTML
export function renderLeaderboard(listEl: HTMLOListElement, entries: LeaderboardEntry[]) {
  listEl.innerHTML = entries
    .map((e) => `<li><strong>${e.name}</strong> — ${e.score} pts</li>`)
    .join("");
}
```
**What goes wrong:** If anyone submits `<img src=x onerror=alert(1)>` as their name, the browser executes that JavaScript for every visitor who opens the leaderboard.

### After (From `examples/pacman-leaderboard/src/game/renderer.ts`)
```ts
export function renderLeaderboard(listEl: HTMLOListElement, entries: readonly LeaderboardEntry[]): void {
  listEl.replaceChildren();

  if (entries.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No scores yet.";
    listEl.appendChild(empty);
    return;
  }

  for (const entry of entries) {
    const li = document.createElement("li");
    const nameEl = document.createElement("strong");
    nameEl.textContent = entry.name;
    const scoreText = document.createTextNode(` — ${entry.score} pts`);
    li.append(nameEl, scoreText);
    listEl.appendChild(li);
  }
}
```
**Why this is safe:** `textContent` and `createTextNode` treat any `<script>` or HTML tag as plain text, never executable code.

---

## 2. Accepting Score Submissions (Input Validation)

### Before (Common AI Output Without Rules)
```ts
// Vulnerable: trusts whatever JSON the client sends
app.post("/api/scores", (req, res) => {
  const { name, score } = req.body;
  scores.push({ name, score });
  res.status(201).json({ ok: true });
});
```
**What goes wrong:** Someone can send `score: 999999999`, `score: -50`, `score: "abc"`, or a 5 MB payload that crashes memory.

### After (From `examples/pacman-leaderboard/src/server/validation.ts`)
```ts
export const MAX_SCORE = 999_990;

export const SubmitScoreSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(16, "Name must be at most 16 characters")
    .regex(/^[A-Za-z0-9_-]+$/, "Name may only contain letters, numbers, _ and -"),
  score: z
    .number()
    .int("Score must be an integer")
    .min(0, "Score cannot be negative")
    .max(MAX_SCORE, `Score cannot exceed ${MAX_SCORE}`)
    .refine((val) => val % 10 === 0, "Score must be a multiple of 10"),
  level: z.number().int().min(1).max(99).default(1)
});
```
**Why this is safe:** Every request is checked at the API boundary before touching the store, and `examples/pacman-leaderboard/tests/api.test.ts` verifies that XSS payloads and invalid scores return HTTP `400`.

---

## 3. Server Defaults & Abuse Protection

### Before (Common AI Output Without Rules)
```ts
// Vulnerable: wide-open CORS, no headers, no rate limit, leaks raw errors
app.use(cors());
app.use(express.json());
```
**What goes wrong:** Any website can call your API (`CORS: *`), bots can flood `POST /api/scores` thousands of times per second, and unhandled errors leak internal stack traces.

### After (From `examples/pacman-leaderboard/src/server/app.ts`)
- `app.disable("x-powered-by")` and `app.use(helmet())` harden HTTP response headers.
- `cors({ origin: allowedOrigin, methods: ["GET", "POST"] })` restricts access to the expected frontend origin.
- `express.json({ limit: "16kb" })` blocks oversized payloads.
- `express-rate-limit` caps `POST /api/scores` at 15 submissions per minute per IP.
- A final error middleware returns `{ error: "Internal server error" }` with status `500` instead of leaking stack traces.
