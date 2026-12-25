import type { Workout } from "@/types/workout";

export default function PlanStats({ plan }: { plan: Workout[] }) {
  const stats = [
    { label: "Exercises", value: plan.length },
    { label: "Minutes", value: plan.reduce((sum, w) => sum + w.duration, 0) },
    { label: "Calories", value: plan.reduce((sum, w) => sum + w.caloriesBurned, 0) },
  ];

  return (
    <div className="mt-6 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-surface py-5">
      {stats.map(({ label, value }, index) => (
        <div key={label} className="px-3 sm:px-5">
          <p className="text-xs text-muted">{label}</p>
          <p className={`font-display text-3xl font-bold ${index === 0 ? "text-accent" : ""}`}>
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}