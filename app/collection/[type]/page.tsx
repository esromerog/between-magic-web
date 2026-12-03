"use client";

// One drink type of the collection. Figma: category (135:973).
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import closeIcon from "@/app/assets/figma/icon-close.svg";
import BommoCard from "@/app/components/bommo-card";
import Icon from "@/app/components/mask-icon";
import Screen from "@/app/components/screen";
import {
  ContainerTransform,
  panelName,
  SharedElement,
} from "@/app/components/transitions";
import { highestRank } from "@/app/lib/characters";
import { drinkTypeOf, parseDrinkType } from "@/app/lib/drink-types";
import { useGame } from "@/app/lib/game-context";
import { placeholderCollectedPercent } from "@/app/lib/placeholders";

export default function Category() {
  const params = useParams<{ type: string }>();
  const { myCharacters, isInWorld } = useGame();
  const type = parseDrinkType(params.type);
  if (!type) notFound();

  const owned = myCharacters.filter((c) => drinkTypeOf(c) === type);
  const best = highestRank(owned);

  return (
    <Screen drink={type} className="gap-4">
      <SharedElement name="collection-title">
        <h1 className="w-fit font-display text-headline">your bommo collection</h1>
      </SharedElement>
      <ContainerTransform name={panelName(type)}>
        <section className="sketch flex flex-1 flex-col gap-4 rounded-sm p-4 text-accent-content [--sketch-fill:var(--color-accent)] [--sketch-stroke:var(--color-accent)]">
          <div>
            <div className="flex items-start justify-between">
              <h2 className="font-display text-title">{type}</h2>
              <Link
                href="/collection"
                aria-label="close"
                className="-my-3 -mr-3 grid size-12 place-items-center rounded-full"
              >
                <Icon src={closeIcon} />
              </Link>
            </div>
            {best && <p>highest class: {best}</p>}
            <p>{owned.length > 0 ? placeholderCollectedPercent : 0}% collected</p>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {owned.map((c) => (
              <BommoCard
                key={c.characterId}
                character={c}
                href={`/collection/${type}/${c.characterId}`}
                inWorld={isInWorld(c.characterId)}
              />
            ))}
          </ul>
        </section>
      </ContainerTransform>
    </Screen>
  );
}
