"use client";

// Figma: "how to play" (145:1355). The scan flow has it as a section above the
// intro (app/bommo/[id]/how-to-play-step.tsx). Elsewhere, HowToPlayButton opens
// it as a full-screen daisyUI modal.
import { useId, useState } from "react";
import ArrowCue from "@/app/components/arrow-cue";
import PageColor from "@/app/components/page-color";
import { useDialog } from "@/app/lib/use-dialog";

const points = [
  "In this game, your drinks are turned into “bommos” or creatures that inhabit a new digital world.",
  "They will work together, fight other drink types, and build a society.",
  "Each bommo will have a unique name and job you select at the beginning.",
  "You can own as many bommos as you want, but only one can have an adventure at a time.",
  "Each drink that you order can become a new bommo in your collection. Keep playing to level them up, and unlock outfits for them.",
];

// The text sits in the middle of the screen, with the way back underneath
export function HowToPlayContent({ onBack }: { onBack: () => void }) {
  const heading = useId();

  return (
    <div className="mx-auto grid w-full max-w-[27rem] flex-1 grid-rows-[minmax(0,1fr)_auto_minmax(max-content,1fr)] px-6 pt-screen pb-[calc(env(safe-area-inset-bottom)+1rem)] text-left">
      <section aria-labelledby={heading} className="row-start-2 flex flex-col gap-2">
        <h2 id={heading} className="font-display text-headline">
          how to play?
        </h2>
        <ul className="flex flex-col gap-6">
          {points.map((point) => (
            <li key={point}>
              <span aria-hidden className="mr-3 text-xs">
                ✦
              </span>
              {point}
            </li>
          ))}
        </ul>
      </section>
      <div className="row-start-3 flex items-end justify-center pt-4">
        <ArrowCue direction="down" onClick={onBack}>
          go back to play!
        </ArrowCue>
      </div>
    </div>
  );
}

export default function HowToPlayButton({
  className,
}: {
  className: string; // styles the "how to play?" button
}) {
  const [dialog, open] = useDialog();
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          open();
          setOpen(true);
        }}
      >
        how to play?
      </button>
      {/* Comes from the top and leaves that way, like the section in the flow */}
      <dialog
        ref={dialog}
        aria-label="how to play?"
        className="modal modal-top"
        onClose={() => setOpen(false)}
      >
        <div className="modal-box flex h-dvh max-h-none w-full max-w-none flex-col rounded-none bg-accent p-0 text-accent-content shadow-none">
          {/* Colors the browser's bars to match, while open */}
          {isOpen && <PageColor />}
          <HowToPlayContent onBack={() => dialog.current?.close()} />
        </div>
      </dialog>
    </>
  );
}
