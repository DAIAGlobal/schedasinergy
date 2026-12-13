import type { WorkoutPlan } from "@/logic/domain/workout-plan";
import type { WorkoutPlanRepository } from "@/logic/ports/workout-plan-repository";

/** Esqueleto de edición: las autorizaciones por rol se añadirán aquí en la siguiente fase. */
export class EditWorkoutPlanUseCase {
  constructor(private readonly plans: WorkoutPlanRepository) {}
  execute(plan: WorkoutPlan) { return this.plans.update(plan); }
}
