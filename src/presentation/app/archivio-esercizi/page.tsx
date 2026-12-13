import { ExerciseArchiveView } from "@/presentation/features/exercises/ExerciseArchiveView";

/** Ruta UI: la carga se conectará a un action/controller en una fase posterior. */
export default function ExerciseArchivePage() {
  return <ExerciseArchiveView exercises={[]} />;
}
