"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";
import PlanCard from "@/components/PlanCard";
import PlanStats from "@/components/PlanStats";
import { usePlan } from "@/hooks/usePlan";

type Tab = "plan" | "saved";
type SortKey = "duration" | "caloriesBurned" | "rating";

const tabs: { id: Tab; label: string }[] = [
  { id: "plan", label: "Today's Plan" },
  { id: "saved", label: "Saved" },
];

export default function MyPlanPage() {
  const [tab, setTab] = useState<Tab>("plan");
  const [sortKey, setSortKey] = useState<SortKey>("duration");
  const { plan, saved, done, ready, removeFromPlan, removeFromSaved, markDone } =
    usePlan();

  const list = [...(tab === "plan" ? plan : saved)].sort((a, b) =>
    sortKey === "rating" ? b.rating - a.rating : a[sortKey] - b[sortKey],
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold uppercase">My Plan</h1>
      <p className="text-sm text-muted">
        Cap of five lifts for today. Finish them, then load more.
      </p>

      <PlanStats plan={plan} />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-lg border border-border p-1">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              className={`cursor-pointer rounded-md px-4 py-1.5 text-xs ${
                tab === id ? "bg-border font-bold" : "text-muted"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-muted">
          Sort By
          <span className="relative">
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="appearance-none rounded-lg border border-border bg-surface py-2 pl-3 pr-8 text-white"
            >
              <option value="duration">Duration</option>
              <option value="caloriesBurned">Calories</option>
              <option value="rating">Rating</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2" />
          </span>
        </label>
      </div>

      {!ready ? (
        <LoadingSpinner />
      ) : list.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-border px-4 py-16 text-center">
          <h2 className="font-display text-xl font-bold uppercase">Nothing here yet</h2>
          <p className="mt-1 text-sm text-muted">
            Browse the library and add a lift to get today moving.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-full bg-accent px-5 py-2 text-xs font-bold text-black"
          >
            Go to workouts
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {list.map((workout) => (
            <PlanCard
              key={workout.id}
              workout={workout}
              done={tab === "plan" && done.includes(workout.id)}
              onDone={tab === "plan" ? () => markDone(workout.id) : undefined}
              onRemove={() =>
                tab === "plan" ? removeFromPlan(workout.id) : removeFromSaved(workout.id)
              }
            />
          ))}
        </ul>
      )}
    </main>
  );
}