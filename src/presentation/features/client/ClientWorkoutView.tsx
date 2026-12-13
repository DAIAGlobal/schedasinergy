import type { WorkoutPlan } from "@/logic/domain/workout-plan";
/** Vista mobile-first prevista para cliente: explicación y registro se reciben desde lógica. */
export function ClientWorkoutView({ workoutPlan }: { workoutPlan: WorkoutPlan }) {
  return <main><h1>{workoutPlan.name}</h1><p>{workoutPlan.dataSpiegazione}</p><form aria-label="Registro allenamento"><label>Data allenamento <input name="training_date" type="date" /></label><button type="submit">Registra allenamento</button></form></main>;
}
