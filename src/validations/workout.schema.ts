import {z} from "zod";

export const workoutSchema = z.object({
  name: z.string().min(3).max(50),
  exercisesCount: z.number().int().min(1).max(20),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  weeklyFrequency: z.number().int().min(1).max(7),
});

export type WorkoutInput = z.infer<typeof workoutSchema>;