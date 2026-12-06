import { createInitialState, setNextDirection, stepGame } from "./game/engine.js";
import { renderGame, renderLeaderboard } from "./game/renderer.js";
import type { Direction, LeaderboardEntry } from "./game/types.js";

const canvas = document.getElementById("game-canvas") as HTMLCanvasElement | null;
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const statusEl = document.getElementById("game-state");
const restartBtn = document.getElementById("restart-btn");
const scoreForm = document.getElementById("score-form") as HTMLFormElement | null;
const playerNameInput = document.getElementById("player-name") as HTMLInputElement | null;
const formStatusEl = document.getElementById("form-status");
const leaderboardList = document.getElementById("leaderboard-list") as HTMLOListElement | null;

const KEY_TO_DIRECTION: Record<string, Direction> = {
  ArrowUp: "up",
  w: "up",
  W: "up",
  ArrowDown: "down",
  s: "down",
  S: "down",
  ArrowLeft: "left",
  a: "left",
  A: "left",
  ArrowRight: "right",
  d: "right",
  D: "right"
};

let state = createInitialState();

function syncHud(): void {
  if (scoreEl) scoreEl.textContent = String(state.score);
  if (livesEl) livesEl.textContent = String(state.lives);
  if (statusEl) statusEl.textContent = state.status.toUpperCase();
}

async function fetchLeaderboard(): Promise<void> {
  if (!leaderboardList) return;
  try {
    const res = await fetch("/api/scores");
    if (!res.ok) return;
    const data = (await res.json()) as { scores: LeaderboardEntry[] };
    renderLeaderboard(leaderboardList, data.scores);
  } catch {
    if (formStatusEl) formStatusEl.textContent = "Leaderboard API offline.";
  }
}

window.addEventListener("keydown", (event) => {
  const dir = KEY_TO_DIRECTION[event.key];
  if (!dir) return;
  event.preventDefault();
  setNextDirection(state, dir);
});

restartBtn?.addEventListener("click", () => {
  state = createInitialState();
  syncHud();
});

scoreForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!playerNameInput || !formStatusEl) return;

  const name = playerNameInput.value.trim();
  formStatusEl.textContent = "Submitting...";

  try {
    const res = await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, score: state.score, level: 1 })
    });

    if (!res.ok) {
      const err = (await res.json()) as { error?: string };
      formStatusEl.textContent = err.error ?? "Failed to submit score.";
      return;
    }

    formStatusEl.textContent = "Score saved!";
    playerNameInput.value = "";
    await fetchLeaderboard();
  } catch {
    formStatusEl.textContent = "Network error submitting score.";
  }
});

const ctx = canvas?.getContext("2d");
if (ctx) {
  syncHud();
  renderGame(ctx, state);
  void fetchLeaderboard();

  window.setInterval(() => {
    stepGame(state);
    syncHud();
    renderGame(ctx, state);
  }, 160);
}
