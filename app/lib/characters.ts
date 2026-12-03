import type { StaticImageData } from "next/image";
import builderIcon from "@/app/assets/figma/icon-builder.svg";
import philosopherIcon from "@/app/assets/figma/icon-philosopher.svg";
import warriorIcon from "@/app/assets/figma/icon-warrior.svg";
import { drinkTypeOf } from "./drink-types";
import { Rank, type Character, type Job } from "./module_bindings/types";

export const jobs: Job["tag"][] = ["Builder", "Warrior", "Philosopher"];

export const jobDetails: Record<
  Job["tag"],
  { label: string; description: string; icon: StaticImageData }
> = {
  Builder: {
    label: "builder",
    description: "create the infrastructure needed for a city",
    icon: builderIcon,
  },
  Warrior: {
    label: "warrior",
    description: "attack other lands or defend from threats",
    icon: warriorIcon,
  },
  Philosopher: {
    label: "philosopher",
    description: "make new discoveries to eventually reach the stars",
    icon: philosopherIcon,
  },
};

// Lowest to highest: the order of the Rank enum in the module.
const ranks = Object.keys(Rank.variants) as Rank["tag"][];

export function rankLabel(rank: Rank["tag"]) {
  return rank.toLowerCase();
}

export function highestRank(characters: Character[]) {
  const best = ranks.findLast((rank) =>
    characters.some((c) => c.rank.tag === rank),
  );
  return best && rankLabel(best);
}

// "gold-class matcha"
export function ratingLabel(character: Character) {
  return `${rankLabel(character.rank.tag)}-class ${drinkTypeOf(character)}`;
}
