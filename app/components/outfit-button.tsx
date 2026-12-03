"use client";

import closeIcon from "@/app/assets/figma/icon-close.svg";
import outfitIcon from "@/app/assets/figma/icon-outfit.svg";
import Icon from "@/app/components/mask-icon";
import { useDialog } from "@/app/lib/use-dialog";

// Outfits aren't built yet, so the button only says so. daisyUI "modal".
export default function OutfitButton({ className = "" }: { className?: string }) {
  const [dialog, open] = useDialog();

  return (
    <>
      <button
        type="button"
        className={`btn btn-cream pr-4 pl-2 ${className}`}
        onClick={open}
      >
        <Icon src={outfitIcon} />
        outfit
      </button>
      <dialog ref={dialog} className="modal">
        <div className="modal-box sketch max-w-81 rounded-lg bg-transparent p-4 text-center text-base-content shadow-none [--sketch-fill:var(--color-base-100)]">
          <form method="dialog" className="flex justify-end">
            <button
              aria-label="close"
              className="-mt-2 -mr-2 grid size-12 cursor-pointer place-items-center rounded-full"
            >
              <Icon src={closeIcon} />
            </button>
          </form>
          <p className="px-4 pb-8 font-display text-headline">
            We’re busy building this feature!
          </p>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
}
