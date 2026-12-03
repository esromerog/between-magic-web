import type { StaticImageData } from "next/image";

// A one-color Figma SVG, painted in the current text color.
export default function Icon({
  src,
  size,
  className = "",
}: {
  src: StaticImageData;
  size?: number; // defaults to the SVG's own size
  className?: string;
}) {
  const mask = `url("${src.src}") center / 100% 100% no-repeat`;

  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        width: size ?? src.width,
        height: size ?? src.height,
        mask,
        WebkitMask: mask,
      }}
    />
  );
}
