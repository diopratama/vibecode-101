import type { GameState, LeaderboardEntry } from "./types.js";

export function renderGame(ctx: CanvasRenderingContext2D, state: GameState): void {
  const rows = state.grid.length;
  const cols = state.grid[0]?.length ?? 1;
  const cellSize = Math.floor(Math.min(ctx.canvas.width / cols, ctx.canvas.height / rows));

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  for (let y = 0; y < rows; y += 1) {
    const row = state.grid[y];
    if (!row) continue;

    for (let x = 0; x < cols; x += 1) {
      const cell = row[x];
      const px = x * cellSize;
      const py = y * cellSize;

      if (cell === "wall") {
        ctx.fillStyle = "#1d4ed8";
        ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2);
      } else if (cell === "pellet") {
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(px + cellSize / 2, py + cellSize / 2, Math.max(2, cellSize * 0.12), 0, Math.PI * 2);
        ctx.fill();
      } else if (cell === "power") {
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(px + cellSize / 2, py + cellSize / 2, Math.max(4, cellSize * 0.24), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Draw Pac-Man
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.arc(
    state.pacman.x * cellSize + cellSize / 2,
    state.pacman.y * cellSize + cellSize / 2,
    cellSize * 0.38,
    0.2 * Math.PI,
    1.8 * Math.PI
  );
  ctx.lineTo(state.pacman.x * cellSize + cellSize / 2, state.pacman.y * cellSize + cellSize / 2);
  ctx.fill();

  // Draw Ghosts
  for (const ghost of state.ghosts) {
    ctx.fillStyle = state.frightenedTicks > 0 ? "#38bdf8" : ghost.color;
    ctx.beginPath();
    ctx.arc(
      ghost.position.x * cellSize + cellSize / 2,
      ghost.position.y * cellSize + cellSize / 2,
      cellSize * 0.36,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

/**
 * Renders leaderboard entries using textContent to prevent DOM XSS.
 */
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
