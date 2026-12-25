"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const router = useRouter();

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <main className="flex flex-col items-center px-4 py-24 text-center">
      <h1 className="font-display text-2xl font-bold uppercase">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-muted">
        We couldn&apos;t load this page. Check your connection and try again.
      </p>
      <button
        type="button"
        onClick={retry}
        className="mt-6 cursor-pointer rounded-full bg-accent px-5 py-2 text-sm font-bold text-black"
      >
        Try again
      </button>
    </main>
  );
}