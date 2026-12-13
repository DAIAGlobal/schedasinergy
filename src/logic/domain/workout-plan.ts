export const USER_ROLES = ["titolare", "istruttore", "cliente"] as const;
export type UserRole = (typeof USER_ROLES)[number];
/** Coincide exactamente con los enums public.sezione_scheda y public.stato_scheda. */
export type WorkoutSection = "Riscaldamento" | "Cuore dell'allenamento" | "Defaticamento e stretching";
export type WorkoutPlan = { id: string; name: string; clientId: string; dataSpiegazione: string | null; sections: WorkoutSection[]; status: "bozza" | "assegnata" | "spiegata" | "completata" };
