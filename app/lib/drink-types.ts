import type { Character, DrinkBase } from "./module_bindings/types";

// The module's drink bases, lowercased. Each has its own accent color, set in
// app/globals.css with [data-drink].
export type DrinkType = Lowercase<DrinkBase["tag"]>;

// In the order the collection lists them.
export const drinkTypes: DrinkType[] = ["matcha", "coffee", "tea"];

export function drinkTypeOf(character: Character) {
  return character.drink.drinkBase.tag.toLowerCase() as DrinkType;
}

// "/collection/matcha" -> "matcha"
export function parseDrinkType(slug: string) {
  return drinkTypes.find((type) => type === slug);
}
