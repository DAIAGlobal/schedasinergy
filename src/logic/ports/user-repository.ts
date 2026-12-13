import type { GymUser, UserRole } from "@/logic/domain/user";

/** Puerto de acceso/roles; autenticación Supabase se añadirá sin filtrar SDK a lógica. */
export interface UserRepository {
  findById(id: string): Promise<GymUser | null>;
  findActiveByRole(role: UserRole): Promise<GymUser[]>;
}
