import type { Exercise } from "@/logic/domain/exercise";
import { EXERCISE_TYPES } from "@/logic/domain/exercise";

type Props = { exercises: Exercise[] };
/** UI pura: recibe datos ya resueltos, presenta filtros y no consulta SQL/Supabase. */
export function ExerciseArchiveView({ exercises }: Props) {
  return <main><h1>Archivio Esercizi</h1><form aria-label="Filtri esercizi"><label>Gruppo muscolare <select name="gruppo_muscolare"><option value="">Tutti</option></select></label><label>Tipologia <select name="tipologia"><option value="">Tutte</option>{EXERCISE_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}</select></label></form><p>{exercises.length} esercizi</p></main>;
}
