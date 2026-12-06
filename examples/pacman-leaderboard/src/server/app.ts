import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { LeaderboardStore } from "./store.js";
import { SubmitScoreSchema } from "./validation.js";

export interface AppOptions {
  corsOrigin?: string;
  enableRateLimit?: boolean;
  store?: LeaderboardStore;
}

export function createApp(options: AppOptions = {}): express.Express {
  const app = express();
  const store = options.store ?? new LeaderboardStore();
  const allowedOrigin = options.corsOrigin ?? process.env.CORS_ORIGIN ?? "http://localhost:5173";

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: allowedOrigin,
      methods: ["GET", "POST"]
    })
  );
  app.use(express.json({ limit: "16kb" }));

  const scoreLimiter = rateLimit({
    windowMs: 60_000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many score submissions. Try again shortly." }
  });

  app.get("/health", (_req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  app.get("/api/scores", (_req: Request, res: Response) => {
    res.json({ scores: store.list() });
  });

  const postHandlers: express.RequestHandler[] = [];
  if (options.enableRateLimit !== false) {
    postHandlers.push(scoreLimiter);
  }

  postHandlers.push((req: Request, res: Response) => {
    const parsed = SubmitScoreSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? "Invalid score payload"
      });
      return;
    }

    const created = store.add(parsed.data);
    res.status(201).json({ entry: created });
  });

  app.post("/api/scores", ...postHandlers);

  // Generic error handler prevents leaking stack traces or internal details.
  app.use((_err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
