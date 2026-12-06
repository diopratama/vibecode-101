import type { CellType, Direction, GameState, Ghost, Position } from "./types.js";

const DEFAULT_MAZE: readonly string[] = [
  "###############",
  "#o.....#.....o#",
  "#.###..#..###.#",
  "#.............#",
  "#.###.#.#.###.#",
  "#.....#.#.....#",
  "###.###.###.###",
  "#......G......#",
  "###.###.###.###",
  "#.....#.#.....#",
  "#.###.#.#.###.#",
  "#......P......#",
  "#.###..#..###.#",
  "#o.....#.....o#",
  "###############"
];

const DIRECTION_DELTAS: Record<Direction, Position> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

const ALL_DIRECTIONS: readonly Direction[] = ["up", "down", "left", "right"];

export const PELLET_POINTS = 10;
export const POWER_PELLET_POINTS = 50;
export const GHOST_POINTS = 200;
export const FRIGHTENED_DURATION_TICKS = 30;

export function createInitialState(): GameState {
  let pacman: Position = { x: 7, y: 11 };
  let ghostHome: Position = { x: 7, y: 7 };
  let remainingPellets = 0;

  const grid: CellType[][] = DEFAULT_MAZE.map((row, y) =>
    Array.from(row).map((char, x): CellType => {
      if (char === "#") return "wall";
      if (char === "o") {
        remainingPellets += 1;
        return "power";
      }
      if (char === ".") {
        remainingPellets += 1;
        return "pellet";
      }
      if (char === "P") {
        pacman = { x, y };
        return "empty";
      }
      if (char === "G") {
        ghostHome = { x, y };
        return "empty";
      }
      return "empty";
    })
  );

  const ghosts: Ghost[] = [
    { id: "blinky", position: { ...ghostHome }, direction: "left", home: { ...ghostHome }, color: "#ef4444" },
    { id: "pinky", position: { x: ghostHome.x - 1, y: ghostHome.y }, direction: "right", home: { ...ghostHome }, color: "#ec4899" },
    { id: "inky", position: { x: ghostHome.x + 1, y: ghostHome.y }, direction: "up", home: { ...ghostHome }, color: "#06b6d4" }
  ];

  return {
    grid,
    pacman,
    direction: "left",
    nextDirection: "left",
    ghosts,
    score: 0,
    lives: 3,
    frightenedTicks: 0,
    status: "playing",
    remainingPellets
  };
}

export function setNextDirection(state: GameState, direction: Direction): void {
  state.nextDirection = direction;
}

function isWalkable(grid: readonly CellType[][], pos: Position): boolean {
  const row = grid[pos.y];
  if (!row) return false;
  const cell = row[pos.x];
  return cell !== undefined && cell !== "wall";
}

function nextPos(pos: Position, dir: Direction): Position {
  const delta = DIRECTION_DELTAS[dir];
  return { x: pos.x + delta.x, y: pos.y + delta.y };
}

function samePos(a: Position, b: Position): boolean {
  return a.x === b.x && a.y === b.y;
}

function moveGhosts(state: GameState): void {
  for (const ghost of state.ghosts) {
    const candidateDirs = ALL_DIRECTIONS.filter((dir) => isWalkable(state.grid, nextPos(ghost.position, dir)));
    if (candidateDirs.length === 0) continue;

    // Prefer continuing forward or turning toward/away from Pac-Man without stalling.
    const sorted = [...candidateDirs].sort((a, b) => {
      const posA = nextPos(ghost.position, a);
      const posB = nextPos(ghost.position, b);
      const distA = Math.abs(posA.x - state.pacman.x) + Math.abs(posA.y - state.pacman.y);
      const distB = Math.abs(posB.x - state.pacman.x) + Math.abs(posB.y - state.pacman.y);
      return state.frightenedTicks > 0 ? distB - distA : distA - distB;
    });

    const chosen = sorted[0] ?? ghost.direction;
    ghost.direction = chosen;
    ghost.position = nextPos(ghost.position, chosen);
  }
}

function handleGhostCollisions(state: GameState): void {
  for (const ghost of state.ghosts) {
    if (!samePos(ghost.position, state.pacman)) continue;

    if (state.frightenedTicks > 0) {
      state.score += GHOST_POINTS;
      ghost.position = { ...ghost.home };
    } else {
      state.lives -= 1;
      if (state.lives <= 0) {
        state.status = "gameover";
        return;
      }
      state.pacman = { x: 7, y: 11 };
      state.direction = "left";
      state.nextDirection = "left";
      for (const g of state.ghosts) {
        g.position = { ...g.home };
      }
      return;
    }
  }
}

export function stepGame(state: GameState): void {
  if (state.status !== "playing") return;

  if (state.frightenedTicks > 0) {
    state.frightenedTicks -= 1;
  }

  const desired = nextPos(state.pacman, state.nextDirection);
  if (isWalkable(state.grid, desired)) {
    state.direction = state.nextDirection;
    state.pacman = desired;
  } else {
    const current = nextPos(state.pacman, state.direction);
    if (isWalkable(state.grid, current)) {
      state.pacman = current;
    }
  }

  const row = state.grid[state.pacman.y];
  const cell = row?.[state.pacman.x];
  if (row && cell === "pellet") {
    row[state.pacman.x] = "empty";
    state.score += PELLET_POINTS;
    state.remainingPellets -= 1;
  } else if (row && cell === "power") {
    row[state.pacman.x] = "empty";
    state.score += POWER_PELLET_POINTS;
    state.remainingPellets -= 1;
    state.frightenedTicks = FRIGHTENED_DURATION_TICKS;
  }

  if (state.remainingPellets <= 0) {
    state.status = "won";
    return;
  }

  handleGhostCollisions(state);
  if (state.status !== "playing") return;

  moveGhosts(state);
  handleGhostCollisions(state);
}
