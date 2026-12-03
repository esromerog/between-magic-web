"use client";

import { usePathname } from "next/navigation";
import { useGame } from "@/app/lib/game-context";
import { signInPath, useRedirect } from "@/app/lib/navigation";

// The collection is for signed-in players only.
export default function CollectionLayout({ children }: LayoutProps<"/collection">) {
  const { isSignedIn } = useGame();
  const pathname = usePathname();

  useRedirect(!isSignedIn && signInPath(pathname));
  return isSignedIn ? children : null;
}
