"use client";

// Where a registered bommo's QR code leads. Its owner sees it, anyone else is
// told it is taken.
import BommoScreen from "@/app/components/bommo-screen";
import OtherOwnerScreen from "@/app/components/other-owner-screen";
import { PageTransition } from "@/app/components/transitions";
import { useCharacterFromUrl, useGame } from "@/app/lib/game-context";
import { useRedirect } from "@/app/lib/navigation";

export default function World() {
  const character = useCharacterFromUrl();
  const { me } = useGame();

  useRedirect(!character.registered && `/bommo/${character.characterId}`);
  if (!character.registered) return null;

  return (
    <PageTransition>
      {character.ownerId === me.playerId ? (
        <BommoScreen
          character={character}
          backHref="/collection"
          backTransition="nav-back"
        />
      ) : (
        <OtherOwnerScreen character={character} />
      )}
    </PageTransition>
  );
}
