"use client";

import { Bookmark, CalendarPlus } from "lucide-react";
import { PLAN_LIMIT, usePlan } from "@/hooks/usePlan";
import type { Workout } from "@/types/workout";

export default function WorkoutActions({ workout }: { workout: Workout }) {
  const { plan, saved, ready, addToPlan, saveWorkout } = usePlan();
  const inPlan = plan.some((w) => w.id === workout.id);
  const isSaved = saved.some((w) => w.id === workout.id);
  const full = plan.length >= PLAN_LIMIT;

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={() => addToPlan(workout)}
        disabled={!ready || inPlan || full}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-black hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CalendarPlus className="size-4" />
        {inPlan ? "In today's plan" : full ? "Plan is full" : "Add to today's plan"}
      </button>
      <button
        type="button"
        onClick={() => saveWorkout(workout)}
        disabled={!ready || isSaved}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:border-accent disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Bookmark className="size-4" />
        {isSaved ? "Saved" : "Save for later"}
      </button>
    </div>
  );
}