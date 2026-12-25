import { Suspense } from "react";
import Hero from "@/components/Hero";
import Library from "@/components/Library";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Hero />

      <section id="library" className="scroll-mt-6 pt-12">
        <h2 className="font-display text-3xl font-bold uppercase">
          The Library
        </h2>
        <p className="text-muted">
          Twelve lifts covering every major muscle group.
        </p>
        <Suspense fallback={<LoadingSpinner />}>
          <Library />
        </Suspense>
      </section>
    </main>
  );
}