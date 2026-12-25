import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Hero />

      <section id="library" className="min-h-screen scroll-mt-6 pt-12">
        <h2 className="font-display text-3xl font-bold uppercase">
          The Library
        </h2>
        <p className="text-muted">
          Twelve lifts covering every major muscle group.
        </p>
      </section>
    </main>
  );
}