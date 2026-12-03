"use client";

// Figma: collection (130:915).
import Link from "next/link";
import Screen from "@/app/components/screen";
import {
  ContainerTransform,
  PageTransition,
  panelName,
  SharedElement,
} from "@/app/components/transitions";
import WorldBadge from "@/app/components/world-badge";
import { highestRank } from "@/app/lib/characters";
import { drinkTypeOf, drinkTypes } from "@/app/lib/drink-types";
import { useGame } from "@/app/lib/game-context";
import { placeholderCollectedPercent } from "@/app/lib/placeholders";

export default function Collection() {
  const { me, myCharacters, isInWorld } = useGame();

  return (
    <PageTransition>
      <Screen>
        <header>
          <p>account</p>
          <Link
            href="/account"
            transitionTypes={["nav-forward"]}
            className="font-bold underline"
          >
            {me.name} &gt;
          </Link>
          <SharedElement name="collection-title">
            <h1 className="mt-6 w-fit font-display text-headline">
              your bommo collection
            </h1>
          </SharedElement>
          <p>add new ones to your world, change their outfits, and view your collection.</p>
        </header>

        <ul className="mt-24 flex flex-col gap-4 [@media(max-height:760px)]:mt-12">
          {drinkTypes.map((type) => {
            const owned = myCharacters.filter((c) => drinkTypeOf(c) === type);
            const best = highestRank(owned);
            return (
              <li key={type} data-drink={type} className="relative">
                <ContainerTransform name={panelName(type)}>
                  <Link
                    href={`/collection/${type}`}
                    className="sketch flex flex-col rounded-sm px-4 py-6 text-accent-content transition-transform duration-200 ease-emphasized active:scale-[0.98] [--sketch-fill:var(--color-accent)] [--sketch-stroke:var(--color-accent)]"
                  >
                    <span className="font-display text-title">{type}</span>
                    {best && <span>highest class: {best}</span>}
                    <span>{owned.length > 0 ? placeholderCollectedPercent : 0}% collected</span>
                  </Link>
                </ContainerTransform>
                {owned.some((c) => isInWorld(c.characterId)) && (
                  <WorldBadge className="-top-1 -right-4" />
                )}
              </li>
            );
          })}
        </ul>
      </Screen>
    </PageTransition>
  );
}
