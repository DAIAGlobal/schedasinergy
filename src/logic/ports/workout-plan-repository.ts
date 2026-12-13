import type { WorkoutPlan } from "@/logic/domain/workout-plan";
export interface WorkoutPlanRepository { create(plan: WorkoutPlan): Promise<WorkoutPlan>; update(plan: WorkoutPlan): Promise<WorkoutPlan>; findById(id: string): Promise<WorkoutPlan | null>; }
