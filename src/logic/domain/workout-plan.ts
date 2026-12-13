/** Coincide exactamente con los enums public.sezione_scheda y public.stato_scheda. */
export type WorkoutSection = "Riscaldamento" | "Cuore dell'allenamento" | "Defaticamento e stretching";
export type WorkoutStatus = "bozza" | "assegnata" | "spiegata" | "completata";
export type WorkoutDetail = { id: string; exerciseId: string; order: number; sets: number | null; repetitions: string | null; targetKg: number | null; restSeconds: number | null; notes: string | null };
export type WorkoutBlock = { id: string; dayLabel: string; section: WorkoutSection; order: number; notes: string | null; details: WorkoutDetail[] };
export type WorkoutPlan = { id: string; name: string; clientId: string; instructorId: string; objective: string; durationWeeks: number; programPhases: string | null; dataSpiegazione: string | null; sections: WorkoutSection[]; status: WorkoutStatus; blocks: WorkoutBlock[] };
export type WorkoutPlanInput = Omit<WorkoutPlan, "id" | "status" | "sections">;
