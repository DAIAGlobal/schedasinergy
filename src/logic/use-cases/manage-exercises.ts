import type { ExerciseFilters, ExerciseInput } from "@/logic/domain/exercise";
import type { ExerciseRepository } from "@/logic/ports/exercise-repository";

function assertExercise(input: ExerciseInput) {
  if (!input.name.trim() || !input.gruppoMuscolare.trim()) throw new Error("Nome e gruppo muscolare sono obbligatori.");
}

export class CreateExerciseUseCase { constructor(private readonly repository: ExerciseRepository) {} async execute(input: ExerciseInput) { assertExercise(input); return this.repository.create(input); } }
export class UpdateExerciseUseCase { constructor(private readonly repository: ExerciseRepository) {} async execute(id: string, input: ExerciseInput) { assertExercise(input); return this.repository.update(id, input); } }
export class DeactivateExerciseUseCase { constructor(private readonly repository: ExerciseRepository) {} execute(id: string) { return this.repository.deactivate(id); } }
export class ListExercisesUseCase { constructor(private readonly repository: ExerciseRepository) {} execute(filters: ExerciseFilters = {}) { return this.repository.findMany(filters); } }
