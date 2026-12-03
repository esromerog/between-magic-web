import type { ComponentProps } from "react";
import lineImage from "@/app/assets/figma/input-line.svg";
import Icon from "@/app/components/mask-icon";

// A centered text field on a hand-drawn line. The line is colored to invite
// typing, and turns dark while the field has focus.
export default function LineInput({
  lineClassName = "",
  ...props
}: ComponentProps<"input"> & {
  lineClassName?: string; // text color of the line when not focused
}) {
  return (
    <div className="mx-auto flex w-full max-w-[16rem] flex-col items-center">
      <input
        autoComplete="off"
        {...props}
        className="peer h-12 w-full bg-transparent text-center font-bold outline-none placeholder:font-normal placeholder:opacity-50"
      />
      <Icon
        src={lineImage}
        className={`-mt-1 -rotate-[2.62deg] -scale-y-100 ${
          props["aria-invalid"]
            ? "text-error"
            : `peer-focus:text-base-content ${lineClassName}`
        }`}
      />
    </div>
  );
}
