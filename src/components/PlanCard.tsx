import Image from "next/image";
import Link from "next/link";
import { Check, Clock, Flame, Star, X } from "lucide-react";
import type { Workout } from "@/types/workout";

interface Props {
  workout: Workout;
  done: boolean;
  onRemove: () => void;
  onDone?: () => void;
}

export default function PlanCard({ workout, done, onRemove, onDone }: Props) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-3 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg sm:h-16 sm:w-24">
          <Image src={workout.image} alt={workout.name} fill sizes="96px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <h3 className={`font-display font-bold uppercase ${done ? "text-muted line-through" : ""}`}>
            {workout.name}
          </h3>
          <p className="text-xs text-muted">{workout.equipment}</p>
          <div className="mt-1 flex flex-wrap gap-3 text-xs">
            <span className="flex items-center gap-1">
              <Clock className="size-3.5 text-accent" /> {workout.duration} min
            </span>
            <span className="flex items-center gap-1">
              <Flame className="size-3.5 text-accent" /> {workout.caloriesBurned} kcal
            </span>
            <span className="flex items-center gap-1">
              <Star className="size-3.5 text-accent" /> {workout.rating}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 md:shrink-0 md:gap-3">
        <Link
          href={`/workouts/${workout.id}`}
          className="rounded-full border border-border px-4 py-2 text-xs hover:border-accent"
        >
          View Details
        </Link>
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            disabled={done}
            className="flex cursor-pointer items-center gap-1 rounded-full bg-accent px-4 py-2 text-xs font-bold text-black disabled:cursor-default disabled:opacity-50"
          >
            <Check className="size-3.5" />
            {done ? "Done" : "Mark as Done"}
          </button>
        )}
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${workout.name}`}
          className="cursor-pointer p-1 text-muted hover:text-red-400"
        >
          <X className="size-4" />
        </button>
      </div>
    </li>
  );
}