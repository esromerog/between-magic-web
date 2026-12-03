"use client";

import { createContext, useContext, type ReactNode } from "react";
import { notFound, useParams } from "next/navigation";
import { useSpacetimeDB, useTable } from "spacetimedb/react";
import LoadingScreen from "@/app/components/loading-screen";
import SessionOpenScreen from "@/app/components/session-open-screen";
import { tables } from "./module_bindings";
import type { Character, Player } from "./module_bindings/types";

type Game = {
  isSignedIn: boolean; // signed in with Auth0 (false for guests)
  me: Player;
  characters: readonly Character[]; // everyone's
  myCharacters: Character[]; // registered to me
  isInWorld: (characterId: number) => boolean;
};

const GameContext = createContext<Game | null>(null);

// Subscribes to the tables once and shows the loading screen until they sync,
// so every screen below can assume the data is there.
export function GameProvider({
  isSignedIn,
  isSessionOpenElsewhere,
  children,
}: {
  isSignedIn: boolean;
  isSessionOpenElsewhere: boolean; // another tab or device is connected as me
  children: ReactNode;
}) {
  const { identity, connectionError } = useSpacetimeDB();
  const [players, playersReady] = useTable(tables.player);
  const [characters, charactersReady] = useTable(tables.character);
  const [activeCharacters, activeReady] = useTable(tables.activeCharacter);

  const me = players.find((p) => identity?.isEqual(p.identity));

  if (!me || !playersReady || !charactersReady || !activeReady) {
    // The library keeps retrying, so this clears once the other one closes.
    if (isSessionOpenElsewhere) return <SessionOpenScreen />;
    return <LoadingScreen error={connectionError?.message} />;
  }

  const game: Game = {
    isSignedIn,
    me,
    characters,
    myCharacters: characters.filter(
      (c) => c.registered && c.ownerId === me.playerId,
    ),
    isInWorld: (id) => activeCharacters.some((a) => a.characterId === id),
  };

  return (
    <GameContext value={game}>
      <div className="enter-fade flex flex-1 flex-col">{children}</div>
    </GameContext>
  );
}

export function useGame() {
  const game = useContext(GameContext);
  if (!game) throw new Error("useGame must be used inside GameProvider");
  return game;
}

// The character whose id is in the URL (the `[id]` segment).
export function useCharacterFromUrl() {
  const { id } = useParams<{ id: string }>();
  const { characters } = useGame();
  const character = characters.find((c) => String(c.characterId) === id);
  if (!character) notFound();
  return character;
}
