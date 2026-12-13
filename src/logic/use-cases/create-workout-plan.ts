import type { WorkoutPlan } from "@/logic/domain/workout-plan";
import type { WorkoutPlanRepository } from "@/logic/ports/workout-plan-repository";
const FIXED_SECTIONS: WorkoutPlan["sections"] = ["Riscaldamento", "Cuore dell'allenamento", "Defaticamento e stretching"];
/** Mantiene las tres secciones obligatorias antes de persistir. */
export class CreateWorkoutPlanUseCase {
  constructor(private readonly plans: WorkoutPlanRepository) {}
  async execute(input: Omit<WorkoutPlan, "id" | "sections" | "status">): Promise<WorkoutPlan> {
    if (!input.name.trim() || !input.clientId) throw new Error("Nome e cliente sono obbligatori.");
    return this.plans.create({ ...input, id: crypto.randomUUID(), sections: FIXED_SECTIONS, status: "bozza" });
  }
}
