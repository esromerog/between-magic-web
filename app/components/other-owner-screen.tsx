// Figma: "other bommo owner" (143:1322). Someone scanned a bommo that is
// already another player's.
import HowToPlay from "@/app/components/how-to-play";
import Screen from "@/app/components/screen";
import { drinkTypeOf } from "@/app/lib/drink-types";
import type { Character } from "@/app/lib/module_bindings/types";

export default function OtherOwnerScreen({
  character,
}: {
  character: Character;
}) {
  return (
    <Screen drink={drinkTypeOf(character)} className="items-center text-center">
      <div className="flex flex-1 flex-col items-center justify-center gap-2">
        <h1 className="font-display text-headline wrap-break-word">
          {character.name} says hi!
        </h1>
        <p className="max-w-60">
          this bommo belongs to someone else! scan a new code to start collecting
        </p>
      </div>
      <HowToPlay className="btn btn-outline w-full max-w-[16.125rem]" />
    </Screen>
  );
}
