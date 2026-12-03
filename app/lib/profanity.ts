// Client-side name filter. A name is rejected if either library flags it:
// - glin-profanity (https://github.com/glincker/glin-profanity): whole words,
//   English and Spanish, leetspeak, spaced letters, look-alike characters.
// - obscenity (https://github.com/jo3-l/obscenity): English words hidden
//   inside longer ones, like "BigDick".
import { Filter } from "glin-profanity";
import {
  DataSet,
  RegExpMatcher,
  englishDataset,
  englishRecommendedTransformers,
  pattern,
} from "obscenity";

// Words the libraries' lists let through. Add more here.
const extraWords = [
  "1488",
  "chink",
  "dyke",
  "gook",
  "heil",
  "hitler",
  "holocaust",
  "isis",
  "kkk",
  "nazi",
  "niqqa",
  "pedo",
  "pedophile",
  "pendejo",
  "terrorist",
  "whore",
];

// Innocent words obscenity would otherwise reject.
const allowedWords = ["cumin", "dickson", "penistone"];

const wholeWords = new Filter({
  languages: ["english", "spanish"],
  detectLeetspeak: true,
  normalizeUnicode: true,
  customWords: extraWords,
});

const dataset = new DataSet<{ originalWord: string }>()
  .addAll(englishDataset)
  // Rejected even inside another word.
  .addPhrase((phrase) => phrase.addPattern(pattern`hitler`))
  .build();

const insideWords = new RegExpMatcher({
  ...dataset,
  whitelistedTerms: [...(dataset.whitelistedTerms ?? []), ...allowedWords],
  ...englishRecommendedTransformers,
});

export function isProfane(text: string) {
  return (
    wholeWords.checkProfanity(text).containsProfanity ||
    insideWords.hasMatch(text)
  );
}

export function isValidName(name: string) {
  return name.trim().length > 0 && !isProfane(name);
}
