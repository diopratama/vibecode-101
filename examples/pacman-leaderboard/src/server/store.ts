import { randomUUID } from "node:crypto";
import type { LeaderboardEntry } from "../game/types.js";
import type { SubmitScoreInput } from "./validation.js";

const MAX_ENTRIES = 10;

export class LeaderboardStore {
  private entries: LeaderboardEntry[] = [];

  add(input: SubmitScoreInput): LeaderboardEntry {
    const entry: LeaderboardEntry = {
      id: randomUUID(),
      name: input.name,
      score: input.score,
      level: input.level,
      createdAt: new Date().toISOString()
    };

    this.entries = [...this.entries, entry]
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_ENTRIES);

    return { ...entry };
  }

  list(): LeaderboardEntry[] {
    return this.entries.map((entry) => ({ ...entry }));
  }

  clear(): void {
    this.entries = [];
  }
}
