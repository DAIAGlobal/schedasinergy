/** Constructor UI; reglas y guardado se delegarán a CreateWorkoutPlanUseCase. */
const FIXED_SECTIONS = ["Riscaldamento", "Cuore dell'allenamento", "Defaticamento e stretching"] as const;
export function WorkoutPlanBuilder() {
  return <main><h1>Nuova Scheda</h1>{FIXED_SECTIONS.map((section) => <section key={section}><h2>{section}</h2></section>)}</main>;
}
