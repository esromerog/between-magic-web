"use client";

// One of my characters.
import { notFound } from "next/navigation";
import BommoScreen from "@/app/components/bommo-screen";
import { drinkTypeOf } from "@/app/lib/drink-types";
import { useCharacterFromUrl, useGame } from "@/app/lib/game-context";

export default function CollectionCharacter() {
  const character = useCharacterFromUrl();
  const { me } = useGame();
  if (!character.registered || character.ownerId !== me.playerId) notFound();

  return (
    <BommoScreen
      character={character}
      backHref={`/collection/${drinkTypeOf(character)}`}
    />
  );
}
