import "server-only";
import type { Exercise, ExerciseFilters, ExerciseInput, ExerciseType } from "@/logic/domain/exercise";
import type { ExerciseRepository } from "@/logic/ports/exercise-repository";
import { getServerPool } from "@/persistence/postgres/pool";

type Row = { id: string; nome: string; gruppo_muscolare: string; tipologia: ExerciseType; descrizione: string | null; video_url: string | null; attivo: boolean; created_by: string | null };
const map = (r: Row): Exercise => ({ id: r.id, name: r.nome, gruppoMuscolare: r.gruppo_muscolare, type: r.tipologia, description: r.descrizione, videoUrl: r.video_url, isActive: r.attivo, createdBy: r.created_by });
export class PostgresExerciseRepository implements ExerciseRepository {
  async findMany(filters: ExerciseFilters) { const clauses: string[] = []; const values: unknown[] = []; const add = (value: unknown) => { values.push(value); return `$${values.length}`; }; if (!filters.includeInactive) clauses.push("attivo = true"); if (filters.gruppoMuscolare) clauses.push(`gruppo_muscolare = ${add(filters.gruppoMuscolare)}`); if (filters.type) clauses.push(`tipologia = ${add(filters.type)}`); if (filters.search) clauses.push(`nome ilike ${add(`%${filters.search}%`)}`); const result = await getServerPool().query<Row>(`select id, nome, gruppo_muscolare, tipologia, descrizione, video_url, attivo, created_by from public.esercizi ${clauses.length ? `where ${clauses.join(" and ")}` : ""} order by nome`, values); return result.rows.map(map); }
  async create(input: ExerciseInput) { const result = await getServerPool().query<Row>("insert into public.esercizi (nome, gruppo_muscolare, tipologia, descrizione, video_url, created_by) values ($1,$2,$3,$4,$5,$6) returning id,nome,gruppo_muscolare,tipologia,descrizione,video_url,attivo,created_by", [input.name, input.gruppoMuscolare, input.type, input.description, input.videoUrl, input.createdBy]); return map(result.rows[0]); }
  async update(id: string, input: ExerciseInput) { const result = await getServerPool().query<Row>("update public.esercizi set nome=$2, gruppo_muscolare=$3, tipologia=$4, descrizione=$5, video_url=$6 where id=$1 returning id,nome,gruppo_muscolare,tipologia,descrizione,video_url,attivo,created_by", [id, input.name, input.gruppoMuscolare, input.type, input.description, input.videoUrl]); if (!result.rows[0]) throw new Error("Esercizio non trovato."); return map(result.rows[0]); }
  async deactivate(id: string) { await getServerPool().query("update public.esercizi set attivo = false where id = $1", [id]); }
}
