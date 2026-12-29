import { cacheLife, cacheTag } from "next/cache";

export async function getExercises() {
  "use cache";

  cacheLife("hours");
  cacheTag("exercise-catalog");

  return [
    {
      id: 1,
      name: "Push Up",
      muscleGroup: "Chest",
    },
    {
      id: 2,
      name: "Squat",
      muscleGroup: "Legs",
    },
    {
      id: 3,
      name: "Pull Up",
      muscleGroup: "Back",
    },
  ];
}