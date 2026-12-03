// Figma: intro (73:39), where the scroll starts.
import type { Ref } from "react";
import ArrowCue from "@/app/components/arrow-cue";
import RatingDoodle from "@/app/components/rating-doodle";
import { ratingLabel } from "@/app/lib/characters";
import type { Character } from "@/app/lib/module_bindings/types";

export default function IntroStep({
  ref,
  character,
  onHowToPlay,
  onNext,
}: {
  ref: Ref<HTMLElement>;
  character: Character;
  onHowToPlay: () => void;
  onNext: () => void;
}) {
  return (
    <section ref={ref} className="flex min-h-dvh snap-start snap-always flex-col">
      <div className="mx-auto flex w-full max-w-[27rem] flex-1 flex-col items-center px-6 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] text-center">
        <ArrowCue direction="up" onClick={onHowToPlay}>
          how to play?
        </ArrowCue>

        <hgroup className="mt-[13dvh] flex flex-col items-center gap-2">
          <h1 className="font-display text-headline">hi!</h1>
          <p className="max-w-60">
            a <strong>bommo</strong> has chosen you to be their adventure partner
          </p>
        </hgroup>

        {/* The character art goes here */}
        <div className="min-h-8 flex-1" />

        <div className="translate-x-11">
          <RatingDoodle rank={character.rank.tag}>
            {ratingLabel(character)}
          </RatingDoodle>
        </div>

        {/* Fades in after a moment, see .scroll-cue in globals.css */}
        <ArrowCue
          direction="down"
          className="scroll-cue mt-[8dvh] max-w-[12.5rem]"
          onClick={onNext}
        >
          scroll down to customize and play!
        </ArrowCue>
      </div>
    </section>
  );
}
