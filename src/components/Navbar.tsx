"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePlan } from "@/hooks/usePlan";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Workouts" },
  { href: "/my-plan", label: "My Plan" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { plan, saved } = usePlan();

  return (
    <header className="border-b border-border">
      <nav className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-y-3 px-4 py-4 sm:px-6 md:grid-cols-3">
        <Logo />

        <ul className="order-3 col-span-2 flex justify-center gap-2 md:order-none md:col-span-1">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-full px-4 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-accent/10 font-semibold text-accent"
                      : "text-muted hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-end gap-4 text-sm">
          <Link href="/my-plan" className="flex items-center gap-2">
            Plan
            <span className="min-w-6 rounded-full bg-accent px-2 py-0.5 text-center text-xs font-bold text-black">
              {plan.length}
            </span>
          </Link>
          <Link href="/my-plan" className="flex items-center gap-2 text-muted">
            Saved
            <span className="min-w-6 rounded-full border border-border px-2 py-0.5 text-center text-xs">
              {saved.length}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}