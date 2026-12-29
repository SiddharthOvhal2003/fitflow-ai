"use server";

import { workoutSchema, type WorkoutInput } from "@/validations/workout.schema";

export type WorkoutActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<keyof WorkoutInput, string>>;
};

function getStringValue(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

export async function createWorkout(
  _previousState: WorkoutActionState,
  formData: FormData,
): Promise<WorkoutActionState> {
  const result = workoutSchema.safeParse({
    name: getStringValue(formData, "name"),
    exercisesCount: Number(getStringValue(formData, "exercisesCount")),
    difficulty: getStringValue(formData, "difficulty"),
    weeklyFrequency: Number(getStringValue(formData, "weeklyFrequency")),
  });

  if (!result.success) {
    const fieldErrors: WorkoutActionState["fieldErrors"] = {};

    for (const issue of result.error.issues) {
      switch (issue.path[0]) {
        case "name":
        case "exercisesCount":
        case "difficulty":
        case "weeklyFrequency":
          fieldErrors[issue.path[0]] ??= issue.message;
          break;
      }
    }

    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      fieldErrors,
    };
  }

  return {
    status: "success",
    message: "Workout details are valid. They have not been saved yet.",
  };
}
