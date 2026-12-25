"use client";

import { useSyncExternalStore } from "react";
import toast from "react-hot-toast";
import type { Workout } from "@/types/workout";

export const PLAN_LIMIT = 5;
const KEY = "fitlog-data";

interface PlanState {
  plan: Workout[];
  saved: Workout[];
  done: number[];
}

const EMPTY: PlanState = { plan: [], saved: [], done: [] };
let cache: PlanState | null = null;
const listeners = new Set<() => void>();

function read(): PlanState {
  if (cache) return cache;
  try {
    const stored = JSON.parse(
      localStorage.getItem(KEY) ?? "null",
    ) as Partial<PlanState> | null;
    cache = {
      plan: Array.isArray(stored?.plan) ? stored.plan : [],
      saved: Array.isArray(stored?.saved) ? stored.saved : [],
      done: Array.isArray(stored?.done) ? stored.done : [],
    };
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: PlanState) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage is unavailable: keep the data in memory
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = () => {
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function addToPlan(workout: Workout) {
  const state = read();
  if (state.plan.some((w) => w.id === workout.id)) return;
  if (state.plan.length >= PLAN_LIMIT) {
    toast.error("Today's plan is full");
    return;
  }
  write({ ...state, plan: [...state.plan, workout] });
  toast.success("Added to today's plan");
}

function saveWorkout(workout: Workout) {
  const state = read();
  if (state.saved.some((w) => w.id === workout.id)) return;
  write({ ...state, saved: [...state.saved, workout] });
  toast.success("Saved for later");
}

function removeFromPlan(id: number) {
  const state = read();
  write({
    ...state,
    plan: state.plan.filter((w) => w.id !== id),
    done: state.done.filter((doneId) => doneId !== id),
  });
  toast.success("Removed from today's plan");
}

function removeFromSaved(id: number) {
  const state = read();
  write({ ...state, saved: state.saved.filter((w) => w.id !== id) });
  toast.success("Removed from saved");
}

function markDone(id: number) {
  const state = read();
  if (state.done.includes(id)) return;
  write({ ...state, done: [...state.done, id] });
  toast.success("Marked as done");
}

export function usePlan() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return {
    ...state,
    ready,
    addToPlan,
    saveWorkout,
    removeFromPlan,
    removeFromSaved,
    markDone,
  };
}