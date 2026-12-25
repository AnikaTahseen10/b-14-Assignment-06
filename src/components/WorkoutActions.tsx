"use client";

import { Bookmark, CalendarPlus } from "lucide-react";
import type { Workout } from "@/types/workout";

export default function WorkoutActions({ workout }: { workout: Workout }) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        data-workout-id={workout.id}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-black hover:brightness-90"
      >
        <CalendarPlus className="size-4" />
        Add to today&apos;s plan
      </button>
      <button
        type="button"
        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:border-accent"
      >
        <Bookmark className="size-4" />
        Save for later
      </button>
    </div>
  );
}