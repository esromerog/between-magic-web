import { useReducer } from "spacetimedb/react";
import { useGame } from "./game-context";
import { reducers } from "./module_bindings";

// A player has one bommo in the world at a time: sending one in takes my others
// out first. Only the website keeps this rule, the module doesn't yet.
export function useSendToWorld() {
  const { myCharacters, isInWorld } = useGame();
  const spawnCharacter = useReducer(reducers.spawnCharacter);
  const despawnCharacter = useReducer(reducers.despawnCharacter);

  return async function sendToWorld(characterId: number) {
    for (const other of myCharacters) {
      if (other.characterId !== characterId && isInWorld(other.characterId)) {
        await despawnCharacter({ characterId: other.characterId });
      }
    }
    await spawnCharacter({ characterId });
  };
}
