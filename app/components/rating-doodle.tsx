import tick1 from "@/app/assets/figma/doodle-tick-1.svg";
import tick2 from "@/app/assets/figma/doodle-tick-2.svg";
import tick3 from "@/app/assets/figma/doodle-tick-3.svg";
import tick4 from "@/app/assets/figma/doodle-tick-4.svg";
import tick5 from "@/app/assets/figma/doodle-tick-5.svg";
import tick6 from "@/app/assets/figma/doodle-tick-6.svg";
import underline from "@/app/assets/figma/doodle-underline.svg";
import Icon from "@/app/components/mask-icon";
import type { Rank } from "@/app/lib/module_bindings/types";

// Colors from the Figma palette (144:1354). Mercury's underline is the animated
// gradient from 107:66, with the yellow sparks of the intro frame.
const colors: Record<Rank["tag"], { underline: string; ticks: string }> = {
  Bronze: { underline: "text-[#ff8159]", ticks: "text-[#ff8159]" },
  Silver: { underline: "text-info", ticks: "text-info" },
  Gold: { underline: "text-warning", ticks: "text-warning" },
  Mercury: { underline: "iridescent", ticks: "text-warning" },
};

// Positions inside a 214x99 box, taken from the intro frame (73:39).
const ticks = [
  { src: tick1, left: 0, top: 43 },
  { src: tick2, left: 7, top: 87 },
  { src: tick3, left: 199.21, top: 0.02 },
  { src: tick4, left: 207.63, top: 45.45 },
  { src: tick5, left: 97.02, top: 6.4 },
  { src: tick6, left: 110, top: 67 },
];

// The handwritten rating with its underline and sparks, colored by rank.
export default function RatingDoodle({
  rank,
  children,
}: {
  rank: Rank["tag"];
  children: string;
}) {
  return (
    <div className="relative h-[99px] w-[214px]">
      <span className="absolute top-[52.5px] -left-[3.6px] flex -rotate-[4.62deg]">
        <Icon src={underline} className={colors[rank].underline} />
      </span>
      {ticks.map(({ src, left, top }) => (
        <span
          key={`${left} ${top}`}
          className={`absolute flex ${colors[rank].ticks}`}
          style={{ left, top }}
        >
          <Icon src={src} />
        </span>
      ))}
      <p className="absolute top-6 left-[111px] -translate-x-1/2 -rotate-[9.28deg] font-hand text-headline whitespace-nowrap">
        {children}
      </p>
    </div>
  );
}
