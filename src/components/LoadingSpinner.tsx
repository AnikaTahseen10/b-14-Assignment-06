export default function LoadingSpinner() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-20">
      <span className="loading loading-spinner loading-lg text-accent" />
      <p className="text-sm text-muted">Loading workouts…</p>
    </div>
  );
}