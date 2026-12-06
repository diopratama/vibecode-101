import { describe, expect, it } from "vitest";
import {
  createInitialState,
  FRIGHTENED_DURATION_TICKS,
  PELLET_POINTS,
  setNextDirection,
  stepGame
} from "../src/game/engine.js";

describe("Pac-Man game engine", () => {
  it("initializes with 3 lives, score 0, and playing status", () => {
    const state = createInitialState();
    expect(state.lives).toBe(3);
    expect(state.score).toBe(0);
    expect(state.status).toBe("playing");
    expect(state.remainingPellets).toBeGreaterThan(0);
  });

  it("moves Pac-Man and collects pellets", () => {
    const state = createInitialState();
    const startX = state.pacman.x;
    const initialPellets = state.remainingPellets;

    setNextDirection(state, "left");
    stepGame(state);

    expect(state.pacman.x).toBe(startX - 1);
    expect(state.score).toBe(PELLET_POINTS);
    expect(state.remainingPellets).toBe(initialPellets - 1);
  });

  it("blocks movement into walls", () => {
    const state = createInitialState();
    // Row 10 directly above Pac-Man (7, 11) is a '#' wall at (7, 10) or open?
    // Let's place Pac-Man next to the top border wall at (1, 1) and move up.
    state.pacman = { x: 1, y: 1 };
    state.direction = "up";
    setNextDirection(state, "up");
    stepGame(state);

    expect(state.pacman).toEqual({ x: 1, y: 1 });
  });

  it("activates frightened mode when eating a power pellet", () => {
    const state = createInitialState();
    state.pacman = { x: 2, y: 1 };
    setNextDirection(state, "left");
    stepGame(state);

    expect(state.pacman).toEqual({ x: 1, y: 1 });
    expect(state.frightenedTicks).toBe(FRIGHTENED_DURATION_TICKS);
  });

  it("marks status as won when the final pellet is eaten", () => {
    const state = createInitialState();
    // Clear all pellets except one at (6, 11)
    for (const row of state.grid) {
      for (let x = 0; x < row.length; x += 1) {
        if (row[x] === "pellet" || row[x] === "power") {
          row[x] = "empty";
        }
      }
    }
    const targetRow = state.grid[11];
    if (targetRow) targetRow[6] = "pellet";
    state.remainingPellets = 1;

    setNextDirection(state, "left");
    stepGame(state);

    expect(state.remainingPellets).toBe(0);
    expect(state.status).toBe("won");
  });
});
