import Image from "next/image";
import logo from "@/app/assets/figma/logo.svg";
import pairBlue from "@/app/assets/figma/sparkle-pair-blue.svg";
import pairPurple from "@/app/assets/figma/sparkle-pair-purple.svg";
import sparkleBlue from "@/app/assets/figma/sparkle-blue.svg";
import sparklePurple from "@/app/assets/figma/sparkle-purple.svg";
import Screen from "./screen";

// Positions from the 402x874 frame, as percentages so they spread over any
// window size.
const sparkles = [
  { src: pairPurple, left: 86, top: 119 },
  { src: pairBlue, left: 39, top: 621 },
  { src: pairBlue, left: 357, top: 723 },
  { src: pairBlue, left: -10, top: 824 },
  { src: sparklePurple, left: 339, top: 501, flipped: true },
  { src: sparkleBlue, left: 343, top: 31, flipped: true },
  { src: sparkleBlue, left: 46, top: 259, flipped: true },
  { src: sparkleBlue, left: -10, top: -15, flipped: true },
];

// Shown while SpacetimeDB connects and syncs.
export default function LoadingScreen({ error }: { error?: string }) {
  return (
    <Screen className="items-center justify-center text-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {sparkles.map(({ src, left, top, flipped }, index) => (
          // The wrapper twinkles, so it doesn't undo the image's own flip
          <span
            key={`${left} ${top}`}
            className="twinkle absolute flex"
            style={{
              left: `${(left / 402) * 100}%`,
              top: `${(top / 874) * 100}%`,
              animationDelay: `${index * -0.55}s`,
            }}
          >
            <Image
              src={src}
              alt=""
              className={flipped ? "rotate-180 -scale-y-100" : ""}
            />
          </span>
        ))}
      </div>
      <Image src={logo} alt="bommo" priority className="mt-12" />
      <h1 className="mt-5 font-display text-title">loading...</h1>
      <div className="absolute inset-x-0 bottom-[8%] mx-auto max-w-60 px-0">
        <p>please wait while your new bommo finds its way to you</p>
        <p role="alert" className="text-sm font-bold">
          {error}
        </p>
      </div>
    </Screen>
  );
}
