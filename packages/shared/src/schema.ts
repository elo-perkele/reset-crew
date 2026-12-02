import { z } from "zod";

export const HABITS = [
  "sunlight",
  "protein-breakfast",
  "walk",
  "lift",
  "lights-out",
] as const;

export type Habit = (typeof HABITS)[number];

export const HabitSchema = z.enum(HABITS);

export const IsoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD");

export const CheckinSchema = z.object({
  user: z.string().trim().min(1),
  habit: HabitSchema,
  date: IsoDateSchema,
  note: z.string().trim().max(500).optional(),
});

export type Checkin = z.infer<typeof CheckinSchema>;

export const StreakSchema = z.object({
  user: z.string().trim().min(1),
  days: z.number().int().nonnegative(),
});

export type Streak = z.infer<typeof StreakSchema>;
