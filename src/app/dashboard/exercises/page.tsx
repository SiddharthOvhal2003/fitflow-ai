import { getExercises } from "@/lib/exercise";

export default async function ExercisesPage() {
  const exercises = await getExercises();

  return (
    <section>
      <h1>Exercises</h1>
      <ul>
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            <h2>{exercise.name}</h2>
            <p>Muscle group: {exercise.muscleGroup}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}