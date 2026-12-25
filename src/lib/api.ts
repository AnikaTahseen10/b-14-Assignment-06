import type { Workout } from "@/types/workout";

const API_URLS = [
  "https://api.abcz.workers.dev/api/fitlog",
  "https://api.api-store.workers.dev/api/fitlog",
];

export async function getWorkouts(): Promise<Workout[]> {
  for (const url of API_URLS) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) continue;

      const data: unknown = await res.json();
      if (Array.isArray(data)) return data as Workout[];
    } catch (error) {
      console.error(`Could not load ${url}`, error);
    }
  }

  throw new Error("Could not load workouts from either API.");
}