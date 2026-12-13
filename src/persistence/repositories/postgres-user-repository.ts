import "server-only";
import type { GymUser, UserRole } from "@/logic/domain/user";
import type { UserRepository } from "@/logic/ports/user-repository";
import { getServerPool } from "@/persistence/postgres/pool";

type UserRow = { id: string; nome: string; cognome: string; email: string | null; telefono: string | null; ruolo: UserRole; attivo: boolean };
const mapUser = (row: UserRow): GymUser => row;
export class PostgresUserRepository implements UserRepository {
  async findById(id: string) { const result = await getServerPool().query<UserRow>("select id, nome, cognome, email, telefono, ruolo, attivo from public.users where id = $1", [id]); return result.rows[0] ? mapUser(result.rows[0]) : null; }
  async findActiveByRole(role: UserRole) { const result = await getServerPool().query<UserRow>("select id, nome, cognome, email, telefono, ruolo, attivo from public.users where ruolo = $1 and attivo = true order by cognome, nome", [role]); return result.rows.map(mapUser); }
}
