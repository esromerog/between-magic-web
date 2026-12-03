"use client";

// One of my characters, full screen. Figma: "bommo screen" (118:612 in the
// world, 118:728 not in the world). Used by /bommo/[id]/world and the
// collection.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import JobCardContent from "@/app/components/job-card";
import OutfitButton from "@/app/components/outfit-button";
import Screen from "@/app/components/screen";
import { bommoName, ContainerTransform } from "@/app/components/transitions";
import { ratingLabel } from "@/app/lib/characters";
import { drinkTypeOf } from "@/app/lib/drink-types";
import { useGame } from "@/app/lib/game-context";
import type { Character } from "@/app/lib/module_bindings/types";
import { signInPath } from "@/app/lib/navigation";
import { useSendToWorld } from "@/app/lib/world";

export default function BommoScreen({
  character,
  backHref,
  backTransition,
}: {
  character: Character;
  backHref: string;
  // Leave out to shrink back into the card this screen grew from
  backTransition?: "nav-back";
}) {
  const { isSignedIn, myCharacters, isInWorld } = useGame();
  const router = useRouter();
  const sendToWorld = useSendToWorld();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();

  const { characterId } = character;
  const inWorld = isInWorld(characterId);
  const replaces = myCharacters.some(
    (c) => c.characterId !== characterId && isInWorld(c.characterId),
  );

  async function addToWorld() {
    setPending(true);
    setError(undefined);
    try {
      await sendToWorld(characterId);
    } catch (e) {
      setError((e as Error).message);
    }
    setPending(false);
  }

  return (
    <ContainerTransform name={bommoName(characterId)}>
      <Screen drink={drinkTypeOf(character)} filled>
        {/* Guests have no collection or outfits */}
        {isSignedIn && (
          <header className="flex items-center justify-between">
            <Link
              href={backHref}
              transitionTypes={backTransition && [backTransition]}
              className="btn btn-outline min-w-34"
            >
              &lt; collection
            </Link>
            <OutfitButton />
          </header>
        )}

        {/* The character art goes here */}
        <div className="min-h-32 flex-1" />

        <p className="underline">{ratingLabel(character)}</p>
        <h1 className="mt-2 font-display text-headline wrap-break-word">
          {character.name}
        </h1>

        <div
          className={`sketch mt-3 flex flex-col gap-2 rounded-sm px-4 py-3 ${
            inWorld ? "text-base-content [--sketch-fill:var(--color-base-100)]" : ""
          }`}
        >
          <JobCardContent job={character.job.tag}>
            <span>
              {inWorld
                ? // The game will report what the bommo is doing
                  "Your bommo is awaiting the world’s creation to start working"
                : "currently not in the world"}
            </span>
          </JobCardContent>

          {!inWorld && (
            <button
              type="button"
              className="btn btn-accent w-full"
              disabled={pending}
              onClick={addToWorld}
            >
              {replaces ? "add this bommo instead" : "add to world"}
            </button>
          )}
          {/* Guests sign in to keep this one before they can get another */}
          {!isSignedIn ? (
            <Link
              href={signInPath("/collection")}
              transitionTypes={["nav-forward"]}
              className="btn btn-outline w-full"
            >
              sign in to save
            </Link>
          ) : (
            inWorld && (
              <button
                type="button"
                className="btn btn-outline w-full"
                onClick={() =>
                  router.push("/collection", { transitionTypes: ["nav-back"] })
                }
              >
                send a new bommo
              </button>
            )
          )}
          {error && (
            <p role="alert" className="text-sm font-bold">
              {error}
            </p>
          )}
        </div>
      </Screen>
    </ContainerTransform>
  );
}
