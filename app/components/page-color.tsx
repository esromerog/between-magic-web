"use client";

import { useLayoutEffect, useRef } from "react";

// Colors the whole document like the screen it sits in, so a phone browser's
// status bar and toolbar match it. (The effect also undoes itself when Next
// hides the page, which a CSS :has() selector wouldn't.)
export default function PageColor() {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const { backgroundColor } = getComputedStyle(ref.current!.parentElement!);
    const targets = [document.documentElement, document.body];
    for (const target of targets) target.style.backgroundColor = backgroundColor;
    return () => {
      for (const target of targets) target.style.backgroundColor = "";
    };
  });

  return <span ref={ref} hidden />;
}
