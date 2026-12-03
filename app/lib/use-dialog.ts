import { useLayoutEffect, useRef } from "react";

// A <dialog> opened as a modal: `const [ref, open] = useDialog()`.
export function useDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  // Next.js hides screens instead of removing them (React <Activity>). A dialog
  // left open there would keep the next screen from taking taps, so close it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  return [ref, () => ref.current?.showModal()] as const;
}
