import type { ReactNode, Ref } from "react";
import arrowImage from "@/app/assets/figma/arrow.svg";
import Icon from "@/app/components/mask-icon";

// One full-height, snapping step of the flow. `onNext` adds the down arrow;
// `nextDisabled` greys it out until the step is filled in.
export default function Step({
  ref,
  onNext,
  nextDisabled = false,
  className = "",
  children,
}: {
  ref?: Ref<HTMLElement>;
  onNext?: () => void;
  nextDisabled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section ref={ref} className="flex min-h-dvh snap-start snap-always flex-col">
      <div className="mx-auto flex w-full max-w-[27rem] flex-1 flex-col items-center px-6 pt-[calc(env(safe-area-inset-top)+0.5rem)] pb-[calc(env(safe-area-inset-bottom)+0.5rem)] text-center">
        <div className={`flex w-full flex-1 flex-col items-center ${className}`}>
          {children}
        </div>
        {onNext && <NextArrow disabled={nextDisabled} onClick={onNext} />}
      </div>
    </section>
  );
}

function NextArrow({
  disabled = false,
  onClick,
}: {
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label="next"
      disabled={disabled}
      className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full transition-opacity disabled:cursor-default disabled:opacity-25"
      onClick={onClick}
    >
      <Icon src={arrowImage} className="rotate-180" />
    </button>
  );
}
