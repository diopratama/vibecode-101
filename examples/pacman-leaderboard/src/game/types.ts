export type Direction = "up" | "down" | "left" | "right";

export type CellType = "wall" | "pellet" | "power" | "empty";

export type GameStatus = "playing" | "won" | "gameover";

export interface Position {
  x: number;
  y: number;
}

export interface Ghost {
  id: string;
  position: Position;
  direction: Direction;
  home: Position;
  color: string;
}

export interface GameState {
  grid: CellType[][];
  pacman: Position;
  direction: Direction;
  nextDirection: Direction;
  ghosts: Ghost[];
  score: number;
  lives: number;
  frightenedTicks: number;
  status: GameStatus;
  remainingPellets: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  level: number;
  createdAt: string;
}
