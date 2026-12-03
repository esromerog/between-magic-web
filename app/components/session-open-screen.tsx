import Screen from "./screen";

export default function SessionOpenScreen() {
  return (
    <Screen className="items-center justify-center text-center">
      <h1 role="alert" className="max-w-60 font-display text-headline">
        You already have a session open!
      </h1>
    </Screen>
  );
}
