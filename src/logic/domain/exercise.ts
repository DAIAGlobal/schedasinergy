/** Coincide exactamente con el enum public.tipologia_esercizio. */
export const EXERCISE_TYPES = ["Macchine e attrezzature", "Manubri e bilancieri", "Corpo libero", "Esercizi funzionali", "Circuiti HIIT e altri programmi"] as const;
export type ExerciseType = (typeof EXERCISE_TYPES)[number];
export type Exercise = { id: string; name: string; gruppoMuscolare: string; type: ExerciseType; description: string | null; videoUrl: string | null; isActive: boolean; createdBy: string | null };
export type ExerciseFilters = Partial<Pick<Exercise, "gruppoMuscolare" | "type">> & { search?: string; includeInactive?: boolean };
export type ExerciseInput = Omit<Exercise, "id" | "isActive">;
