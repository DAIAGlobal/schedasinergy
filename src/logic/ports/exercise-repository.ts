import type { Exercise, ExerciseFilters } from "@/logic/domain/exercise";
/** Puerto: la lógica conoce este contrato, nunca el proveedor concreto de datos. */
export interface ExerciseRepository { findMany(filters: ExerciseFilters): Promise<Exercise[]>; }
