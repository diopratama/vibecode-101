import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/server/app.js";
import { LeaderboardStore } from "../src/server/store.js";

describe("Leaderboard API", () => {
  it("returns ok on /health", async () => {
    const app = createApp({ enableRateLimit: false });
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("accepts valid score submissions and sorts descending", async () => {
    const store = new LeaderboardStore();
    const app = createApp({ store, enableRateLimit: false });

    const r1 = await request(app)
      .post("/api/scores")
      .send({ name: "alice_1", score: 1200, level: 2 });
    expect(r1.status).toBe(201);

    const r2 = await request(app)
      .post("/api/scores")
      .send({ name: "bob-2", score: 2500, level: 3 });
    expect(r2.status).toBe(201);

    const list = await request(app).get("/api/scores");
    expect(list.status).toBe(200);
    expect(list.body.scores.map((s: { name: string }) => s.name)).toEqual(["bob-2", "alice_1"]);
  });

  it("rejects XSS payloads in player names", async () => {
    const app = createApp({ enableRateLimit: false });
    const res = await request(app)
      .post("/api/scores")
      .send({ name: "<script>alert(1)</script>", score: 100 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it("rejects scores not divisible by 10 or out of bounds", async () => {
    const app = createApp({ enableRateLimit: false });

    const oddScore = await request(app)
      .post("/api/scores")
      .send({ name: "player1", score: 123 });
    expect(oddScore.status).toBe(400);

    const negativeScore = await request(app)
      .post("/api/scores")
      .send({ name: "player1", score: -10 });
    expect(negativeScore.status).toBe(400);
  });
});
