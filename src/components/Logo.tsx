import Link from "next/link";
import { Dumbbell } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Dumbbell className="size-6 text-accent" strokeWidth={2.5} />
      <span className="font-display text-xl font-bold uppercase">FitLog</span>
    </Link>
  );
}