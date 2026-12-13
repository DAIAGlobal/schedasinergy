import type { WorkoutPlan } from "@/logic/domain/workout-plan";
import type { WorkoutPlanRepository } from "@/logic/ports/workout-plan-repository";

/** Duplica sin reutilizar el identificador ni publicar automáticamente la nueva scheda. */
export class DuplicateWorkoutPlanUseCase {
  constructor(private readonly plans: WorkoutPlanRepository) {}
  async execute(sourceId: string): Promise<WorkoutPlan> {
    const source = await this.plans.findById(sourceId);
    if (!source) throw new Error("Scheda non trovata.");
    return this.plans.create({ ...source, id: crypto.randomUUID(), name: `${source.name} (copia)`, status: "bozza" });
  }
}
