import type { Exercise, ExerciseFilters } from "@/logic/domain/exercise";
import type { ExerciseRepository } from "@/logic/ports/exercise-repository";
/** Implementación pendiente de conectar al cliente Supabase, aislada de UI y lógica. */
export class SupabaseExerciseRepository implements ExerciseRepository { async findMany(_filters: ExerciseFilters): Promise<Exercise[]> { throw new Error("SupabaseExerciseRepository aún no está conectado."); } }
