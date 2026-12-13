export const USER_ROLES = ["titolare", "istruttore", "cliente"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export type GymUser = {
  id: string;
  nome: string;
  cognome: string;
  email: string | null;
  telefono: string | null;
  ruolo: UserRole;
  attivo: boolean;
};
