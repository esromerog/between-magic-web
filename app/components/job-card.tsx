import type { ReactNode } from "react";
import Icon from "@/app/components/mask-icon";
import { jobDetails } from "@/app/lib/characters";
import type { Job } from "@/app/lib/module_bindings/types";

// The inside of the Figma "Job Button": icon, job name, then whatever follows.
// The card around it (a .sketch element) is up to the caller.
export default function JobCardContent({
  job,
  children,
}: {
  job: Job["tag"];
  children: ReactNode;
}) {
  const { label, icon } = jobDetails[job];

  return (
    <span className="flex w-full flex-col items-start gap-2 text-left">
      <Icon src={icon} />
      <span className="flex w-full flex-col">
        <span className="font-display text-title">{label}</span>
        {children}
      </span>
    </span>
  );
}
