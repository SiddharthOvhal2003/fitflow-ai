"use client";

import { useActionState } from "react";
import { createWorkout, type WorkoutActionState } from "./actions";

const initialState: WorkoutActionState = {
  status: "idle",
  message: "",
};

export default function WorkoutForm() {
  const [state, formAction, isPending] = useActionState(
    createWorkout,
    initialState,
  );

  return (
    <form
      action={formAction}
      noValidate
      className="mt-6 flex max-w-md flex-col gap-4"
    >
      <div>
        <label htmlFor="name" className="mb-1 block">
          Workout name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded border px-3 py-2"
          aria-invalid={Boolean(state.fieldErrors?.name)}
          aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
        />
        {state.fieldErrors?.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600">
            {state.fieldErrors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="exercisesCount" className="mb-1 block">
          Number of exercises
        </label>
        <input
          id="exercisesCount"
          name="exercisesCount"
          type="number"
          min="1"
          max="20"
          step="1"
          required
          className="w-full rounded border px-3 py-2"
          aria-invalid={Boolean(state.fieldErrors?.exercisesCount)}
          aria-describedby={
            state.fieldErrors?.exercisesCount
              ? "exercisesCount-error"
              : undefined
          }
        />
        {state.fieldErrors?.exercisesCount && (
          <p id="exercisesCount-error" className="mt-1 text-sm text-red-600">
            {state.fieldErrors.exercisesCount}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="difficulty" className="mb-1 block">
          Difficulty
        </label>
        <select
          id="difficulty"
          name="difficulty"
          required
          defaultValue=""
          className="w-full rounded border px-3 py-2"
          aria-invalid={Boolean(state.fieldErrors?.difficulty)}
          aria-describedby={
            state.fieldErrors?.difficulty ? "difficulty-error" : undefined
          }
        >
          <option value="" disabled>
            Select difficulty
          </option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        {state.fieldErrors?.difficulty && (
          <p id="difficulty-error" className="mt-1 text-sm text-red-600">
            {state.fieldErrors.difficulty}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="weeklyFrequency" className="mb-1 block">
          Workouts per week
        </label>
        <input
          id="weeklyFrequency"
          name="weeklyFrequency"
          type="number"
          min="1"
          max="7"
          step="1"
          required
          className="w-full rounded border px-3 py-2"
          aria-invalid={Boolean(state.fieldErrors?.weeklyFrequency)}
          aria-describedby={
            state.fieldErrors?.weeklyFrequency
              ? "weeklyFrequency-error"
              : undefined
          }
        />
        {state.fieldErrors?.weeklyFrequency && (
          <p id="weeklyFrequency-error" className="mt-1 text-sm text-red-600">
            {state.fieldErrors.weeklyFrequency}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "Creating..." : "Create"}
      </button>

      {state.message && (
        <p
          role={state.status === "error" ? "alert" : "status"}
          aria-live={state.status === "error" ? "assertive" : "polite"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
