"use client";

// Where Auth0 sends players back to. Players who already have a username go
// straight on. Figma: username (130:853).
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useUser } from "@auth0/nextjs-auth0";
import { useReducer } from "spacetimedb/react";
import LineInput from "@/app/components/line-input";
import Screen from "@/app/components/screen";
import { PageTransition } from "@/app/components/transitions";
import { useGame } from "@/app/lib/game-context";
import { reducers } from "@/app/lib/module_bindings";
import { safeReturnTo, signInPath, useRedirect } from "@/app/lib/navigation";
import { isProfane, isValidName } from "@/app/lib/profanity";

const MAX_LENGTH = 12;

export default function Username() {
  const { isSignedIn, me } = useGame();
  const returnTo = safeReturnTo(useSearchParams().get("returnTo"));
  const { user } = useUser(); // the Auth0 profile, for the email
  const setPlayerName = useReducer(reducers.setPlayerName);
  const [name, setName] = useState("");
  const [error, setError] = useState<string>();
  const valid = isValidName(name) && name.trim().length <= MAX_LENGTH;

  // Saving updates `me.name`, which moves on to `returnTo`.
  const leaveTo = !isSignedIn
    ? signInPath(returnTo)
    : me.name !== "" && returnTo;
  useRedirect(leaveTo);
  if (leaveTo) return null;

  // Auth0's login page again, asking for credentials even if a session exists.
  const otherEmail = `/auth/login?${new URLSearchParams({
    prompt: "login",
    returnTo: `/username?${new URLSearchParams({ returnTo })}`,
  })}`;

  return (
    <PageTransition>
      <Screen className="items-center text-center">
        <form
          className="flex w-full flex-1 flex-col items-center justify-center pt-11"
          onSubmit={(event) => {
            event.preventDefault();
            if (!valid) return;
            setPlayerName({ name: name.trim() }).catch((e: Error) =>
              setError(e.message),
            );
          }}
        >
          <label htmlFor="username" className="font-display text-headline">
            username
          </label>
          <p className="max-w-60">
            you don’t yet have an account with this email! what do you want to be
            called?
          </p>
          <div className="mt-10 w-full">
            <LineInput
              id="username"
              aria-invalid={isProfane(name)}
              autoCapitalize="none"
              maxLength={MAX_LENGTH}
              spellCheck={false}
              lineClassName="text-secondary"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn btn-secondary mt-8 w-full max-w-[16.125rem]"
            disabled={!valid}
          >
            create account
          </button>
          {error && (
            <p role="alert" className="mt-3 text-sm font-bold">
              {error}
            </p>
          )}
        </form>
        <div className="flex flex-col items-center gap-3">
          {user?.email && (
            <p className="max-w-52 wrap-anywhere">
              signing up with {user.email}
            </p>
          )}
          <a href={otherEmail} className="font-bold underline">
            use another email
          </a>
        </div>
      </Screen>
    </PageTransition>
  );
}
