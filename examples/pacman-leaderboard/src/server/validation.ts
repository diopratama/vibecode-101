import { z } from "zod";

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

export type SubmitScoreInput = z.infer<typeof SubmitScoreSchema>;
