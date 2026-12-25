import Image from "next/image";
import Link from "next/link";
import { Clock, Flame, Star } from "lucide-react";
import type { Workout } from "@/types/workout";
import TagList from "./TagList";

export default function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <Link
      href={`/workouts/${workout.id}`}
      className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50"
    >
      <div className="relative aspect-[2/1]">
        <Image
          src={workout.image}
          alt={workout.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <TagList tags={workout.muscleGroups} />
        <h3 className="mt-3 font-display text-lg font-bold uppercase">
          {workout.name}
        </h3>
        <p className="text-xs text-muted">{workout.equipment}</p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-4 border-t border-border pt-3 text-xs text-muted">
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" /> {workout.duration} min
            </span>
            <span className="flex items-center gap-1">
              <Flame className="size-3.5" /> {workout.caloriesBurned} kcal
            </span>
            <span className="flex items-center gap-1">
              <Star className="size-3.5" /> {workout.rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}