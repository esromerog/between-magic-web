import Link from "next/link";
import Icon from "@/app/components/mask-icon";
import { bommoName, ContainerTransform } from "@/app/components/transitions";
import WorldBadge from "@/app/components/world-badge";
import { jobDetails, rankLabel } from "@/app/lib/characters";
import type { Character } from "@/app/lib/module_bindings/types";

// Figma: "Bommo Preview Card" (135:1150).
export default function BommoCard({
  character,
  href,
  inWorld,
}: {
  character: Character;
  href: string;
  inWorld: boolean;
}) {
  const { label, icon } = jobDetails[character.job.tag];

  return (
    <li className="relative flex">
      <ContainerTransform name={bommoName(character.characterId)}>
        <Link
          href={href}
          className="sketch flex min-h-35 w-full min-w-0 flex-col justify-end gap-1 rounded-lg p-4 transition-transform duration-200 ease-emphasized active:scale-[0.98]"
        >
          <span className="underline">{rankLabel(character.rank.tag)}</span>
          <span className="font-display text-title wrap-break-word">
            {character.name}
          </span>
          <span className="flex items-center gap-1">
            <Icon src={icon} size={18} />
            {label}
          </span>
        </Link>
      </ContainerTransform>
      {inWorld && <WorldBadge className="-top-3 -right-3" />}
    </li>
  );
}
