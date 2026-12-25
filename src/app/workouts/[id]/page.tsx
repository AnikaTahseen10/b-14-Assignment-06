import Image from "next/image";
import { notFound } from "next/navigation";
import TagList from "@/components/TagList";
import WorkoutActions from "@/components/WorkoutActions";
import { getWorkout } from "@/lib/api";

export default async function WorkoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const workout = await getWorkout(Number(id));
  if (!workout) notFound();

  const specs = [
    ["Equipment", workout.equipment],
    ["Difficulty", workout.difficulty],
    ["Sets", workout.sets],
    ["Reps", workout.reps],
    ["Duration", `${workout.duration} min`],
    ["Calories", `${workout.caloriesBurned} kcal`],
    ["Rating", workout.rating],
  ];

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2">
      <div className="relative aspect-[4/5] w-full self-start overflow-hidden rounded-2xl">
        <Image
          src={workout.image}
          alt={workout.name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div>
        <h1 className="font-display text-3xl font-bold uppercase sm:text-4xl">
          {workout.name}
        </h1>
        <p className="mb-4 mt-2 text-muted">{workout.description}</p>
        <TagList tags={workout.muscleGroups} />

        <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
          {specs.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-xs font-bold uppercase text-muted">{label}</dt>
              <dd className="text-right">{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-8 font-bold uppercase">Instructions</h2>
        <ol className="mt-3 list-inside list-decimal space-y-3 text-sm text-gray-300">
          {workout.instructions.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <WorkoutActions workout={workout} />
      </div>
    </main>
  );
}