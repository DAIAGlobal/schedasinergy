import type { WorkoutPlan } from "@/logic/domain/workout-plan";
import type { WorkoutPlanRepository } from "@/logic/ports/workout-plan-repository";
export class SupabaseWorkoutPlanRepository implements WorkoutPlanRepository {
  async create(_plan: WorkoutPlan): Promise<WorkoutPlan> { throw new Error("SupabaseWorkoutPlanRepository aún no está conectado."); }
  async update(_plan: WorkoutPlan): Promise<WorkoutPlan> { throw new Error("SupabaseWorkoutPlanRepository aún no está conectado."); }
  async findById(_id: string): Promise<WorkoutPlan | null> { throw new Error("SupabaseWorkoutPlanRepository aún no está conectado."); }
}
