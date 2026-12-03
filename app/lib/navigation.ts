"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Replaces the current screen as soon as `to` is set.
export function useRedirect(to: string | false) {
  const router = useRouter();
  useEffect(() => {
    if (to) router.replace(to);
  }, [to, router]);
}

export function signInPath(returnTo: string) {
  return `/sign-in?${new URLSearchParams({ returnTo })}`;
}

// `returnTo` comes from the URL, so only accept paths inside this app.
export function safeReturnTo(value: string | null, fallback = "/collection") {
  return value && /^\/(?![/\\])/.test(value) ? value : fallback;
}
