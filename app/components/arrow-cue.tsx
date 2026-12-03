import type { ReactNode } from "react";
import arrowImage from "@/app/assets/figma/arrow.svg";
import Icon from "@/app/components/mask-icon";

// A label with an arrow pointing to where it leads: "how to play?" above the
// intro, "go back to play!" under how to play. Figma: 73:39 and 145:1355.
export default function ArrowCue({
  direction,
  className = "",
  onClick,
  children,
}: {
  direction: "up" | "down";
  className?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-lg p-2 text-center font-bold ${
        direction === "up" ? "flex-col-reverse" : "flex-col"
      } ${className}`}
      onClick={onClick}
    >
      <span>{children}</span>
      <Icon
        src={arrowImage}
        className={direction === "down" ? "rotate-180" : ""}
      />
    </button>
  );
}
