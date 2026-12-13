import type { ExerciseFilters } from "@/logic/domain/exercise";
import type { ExerciseRepository } from "@/logic/ports/exercise-repository";
/** Caso de uso: punto único para validación y futuras reglas del catálogo/metabólico. */
export class ListExercisesUseCase { constructor(private readonly exercises: ExerciseRepository) {} execute(filters: ExerciseFilters) { return this.exercises.findMany(filters); } }
