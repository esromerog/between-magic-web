// Figma: "job selection" (79:210).
import type { Ref } from "react";
import JobCardContent from "@/app/components/job-card";
import { jobDetails, jobs } from "@/app/lib/characters";
import type { Job } from "@/app/lib/module_bindings/types";
import Step from "./step";

const tilts: Record<Job["tag"], string> = {
  Builder: "-rotate-[6.46deg]",
  Warrior: "rotate-[4.06deg]",
  Philosopher: "-rotate-[4.52deg]",
};

export default function JobStep({
  ref,
  job,
  onChange,
  onNext,
}: {
  ref: Ref<HTMLElement>;
  job: Job["tag"] | undefined;
  onChange: (job: Job["tag"]) => void;
  onNext: () => void;
}) {
  return (
    <Step
      ref={ref}
      onNext={onNext}
      nextDisabled={!job}
      className="justify-center py-4"
    >
      <h1 id="job-heading" className="font-display text-headline">
        what is their job?
      </h1>
      <p className="max-w-60">
        your bommo will specialize in this job during the game
      </p>

      {/* The gaps make room for the tilted corners; short screens get less. */}
      <div
        role="radiogroup"
        aria-labelledby="job-heading"
        className="mt-12 flex w-full max-w-74 flex-col gap-10 [@media(max-height:760px)]:mt-6 [@media(max-height:760px)]:gap-8"
      >
        {jobs.map((option) => (
          <label
            key={option}
            className={`sketch cursor-pointer rounded-sm px-4 py-3 transition-transform duration-300 ease-emphasized has-focus-visible:outline-2 has-focus-visible:outline-offset-4 active:scale-[0.98] [@media(max-height:760px)]:py-2 ${tilts[option]} ${
              job === option
                ? "text-accent-content [--sketch-fill:var(--color-accent)]"
                : ""
            }`}
          >
            <input
              type="radio"
              name="job"
              className="sr-only"
              checked={job === option}
              onChange={() => onChange(option)}
            />
            <JobCardContent job={option}>
              <span>{jobDetails[option].description}</span>
            </JobCardContent>
          </label>
        ))}
      </div>
    </Step>
  );
}
