import type { ReactNode } from "react";
import type { DrinkType } from "@/app/lib/drink-types";
import PageColor from "./page-color";

// Every screen: a background that fills the window, with the phone-width column
// (24px margins) centered in it.
export default function Screen({
  drink,
  filled = false,
  className = "",
  children,
}: {
  drink?: DrinkType; // sets the accent color
  filled?: boolean; // paint the whole background with the accent
  className?: string;
  children: ReactNode;
}) {
  return (
    <main
      data-drink={drink}
      className={`relative flex min-h-dvh w-full flex-1 flex-col ${
        filled ? "bg-accent text-accent-content" : "bg-base-100"
      }`}
    >
      <PageColor />
      <div
        className={`mx-auto flex w-full max-w-[27rem] flex-1 flex-col px-6 pt-screen pb-screen ${className}`}
      >
        {children}
      </div>
    </main>
  );
}
