// Figma: "name selection" (79:170).
import type { Ref } from "react";
import LineInput from "@/app/components/line-input";
import { isProfane, isValidName } from "@/app/lib/profanity";
import Step from "./step";

const MAX_LENGTH = 16; // a little longer than usernames

export default function NameStep({
  inputRef,
  ref,
  name,
  onChange,
  onNext,
}: {
  inputRef: Ref<HTMLInputElement>;
  ref: Ref<HTMLElement>;
  name: string;
  onChange: (name: string) => void;
  onNext: () => void;
}) {
  const valid = isValidName(name);

  return (
    <Step ref={ref} onNext={onNext} nextDisabled={!valid} className="justify-center pt-12">
      <h1 className="font-display text-headline">what is their name?</h1>
      <p className="max-w-70">
        what others will call them by and how they appear in your collection
      </p>
      <form
        className="mt-16 w-full"
        onSubmit={(event) => {
          event.preventDefault();
          if (valid) onNext();
        }}
      >
        <LineInput
          ref={inputRef}
          aria-label="name"
          aria-invalid={isProfane(name)}
          enterKeyHint="next"
          maxLength={MAX_LENGTH}
          // The drink's color, darkened to stand out on the cream
          lineClassName="text-[color-mix(in_srgb,var(--color-accent),black_35%)]"
          value={name}
          onChange={(event) => onChange(event.target.value)}
        />
      </form>
    </Step>
  );
}
