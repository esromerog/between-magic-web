// Figma: "review the details" (118:507).
import type { Ref } from "react";
import DetailRow from "@/app/components/detail-row";
import OutfitButton from "@/app/components/outfit-button";
import { bommoName, ContainerTransform } from "@/app/components/transitions";
import { jobDetails, ratingLabel } from "@/app/lib/characters";
import { useGame } from "@/app/lib/game-context";
import type { Character, Job } from "@/app/lib/module_bindings/types";
import Step from "./step";

export default function ReviewStep({
  ref,
  character,
  name,
  job,
  saving,
  error,
  onEditName,
  onEditJob,
  onAddToWorld,
  onSave,
}: {
  ref: Ref<HTMLElement>;
  character: Character;
  name: string;
  job: Job["tag"];
  saving: boolean;
  error: string | undefined;
  onEditName: () => void;
  onEditJob: () => void;
  onAddToWorld: () => void;
  onSave: () => void;
}) {
  const { isSignedIn } = useGame();

  return (
    <Step ref={ref} className="pt-8 pb-4">
      <h1 className="font-display text-headline">review the details</h1>
      <p className="max-w-60">after saving, you won’t be able to go back and edit</p>

      <div className="flex w-full flex-1 flex-col items-center justify-center py-8">
        <ContainerTransform name={bommoName(character.characterId)}>
          <div className="sketch flex max-h-135 min-h-80 w-full max-w-81 flex-1 -rotate-[2.49deg] flex-col rounded-xl px-4 py-3 text-left text-accent-content [--sketch-fill:var(--color-accent)] [--sketch-shadow:6px_6px_0_var(--color-base-content)]">
            {/* Guests have no outfits */}
            {isSignedIn && <OutfitButton className="self-end" />}
            {/* The character art goes here */}
            <div className="mt-auto flex flex-col gap-2">
              <DetailRow label="rating" value={ratingLabel(character)} />
              <DetailRow label="name" value={name.trim()} onEdit={onEditName} />
              <DetailRow label="job" value={jobDetails[job].label} onEdit={onEditJob} />
            </div>
          </div>
        </ContainerTransform>
      </div>

      <div className="flex w-full max-w-[16.125rem] flex-col gap-3">
        <button
          type="button"
          className="btn btn-accent"
          disabled={saving}
          onClick={onAddToWorld}
        >
          add to world &gt;
        </button>
        <button
          type="button"
          className="btn btn-outline"
          disabled={saving}
          onClick={onSave}
        >
          save &amp; go to collection
        </button>
        {error && (
          <p role="alert" className="text-sm font-bold">
            {error}
          </p>
        )}
      </div>
    </Step>
  );
}
