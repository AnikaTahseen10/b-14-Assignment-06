import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="grid items-center gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-10 md:grid-cols-[3fr_2fr] lg:px-12 lg:py-14">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-accent">
          Workout Library
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
          Train with intent. Log every set.
        </h1>
        <p className="mt-4 max-w-md text-muted">
          FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into
          today&apos;s plan, and watch the week&apos;s work add up.
        </p>
        <a
          href="#library"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-bold uppercase text-black hover:brightness-90"
        >
          Browse Workouts
          <ArrowDown className="size-4" />
        </a>
      </div>

      <Image
        src="/banner.png"
        alt="Athlete training on a biceps curl machine"
        width={400}
        height={400}
        priority
        className="mx-auto h-auto w-full max-w-xs lg:max-w-sm"
      />
    </section>
  );
}