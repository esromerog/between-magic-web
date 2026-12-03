// The "in the world" sticker. Position it with `className`.
export default function WorldBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`sketch pointer-events-none absolute z-10 rotate-[9.82deg] rounded-full px-3 font-hand text-title whitespace-nowrap text-neutral-content [--sketch-fill:var(--color-neutral)] [--sketch-stroke:var(--color-neutral)] ${className}`}
    >
      in the world
    </span>
  );
}
