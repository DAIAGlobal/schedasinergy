import type { Exercise, ExerciseFilters, ExerciseInput } from "@/logic/domain/exercise";
/** Puerto: la lógica conoce este contrato, nunca el proveedor concreto de datos. */
export interface ExerciseRepository { findMany(filters: ExerciseFilters): Promise<Exercise[]>; create(input: ExerciseInput): Promise<Exercise>; update(id: string, input: ExerciseInput): Promise<Exercise>; deactivate(id: string): Promise<void>; }
