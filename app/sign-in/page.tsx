"use client";

// Figma: sign in (130:783). The password itself is typed on Auth0's page.
import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useReducer } from "spacetimedb/react";
import logo from "@/app/assets/figma/logo.svg";
import LineInput from "@/app/components/line-input";
import Screen from "@/app/components/screen";
import { PageTransition } from "@/app/components/transitions";
import { useGame } from "@/app/lib/game-context";
import { newClaimCode, saveClaimCode } from "@/app/lib/guest-claim";
import { reducers } from "@/app/lib/module_bindings";
import { safeReturnTo, useRedirect } from "@/app/lib/navigation";

export default function SignIn() {
  const { isSignedIn } = useGame();
  const returnTo = safeReturnTo(useSearchParams().get("returnTo"));
  const createGuestClaim = useReducer(reducers.createGuestClaim);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();

  useRedirect(isSignedIn && returnTo);
  if (isSignedIn) return null;

  // `options` are passed on to Auth0 by the SDK's /auth/login route.
  async function signIn(options: Record<string, string>) {
    setError(undefined);
    try {
      // Keep the guest's characters: see app/lib/guest-claim.ts
      const code = newClaimCode();
      await createGuestClaim({ code });
      saveClaimCode(code);
    } catch (e) {
      setError((e as Error).message);
      return;
    }
    const query = new URLSearchParams({
      ...options,
      returnTo: `/username?${new URLSearchParams({ returnTo })}`,
    });
    // A full page load: /auth/login is the Auth0 SDK's route, and SpacetimeDB
    // has to reconnect as the signed-in player afterwards.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/auth/login?${query}`);
  }

  return (
    <PageTransition>
      <Screen className="items-center justify-center text-center">
        <Image src={logo} alt="bommo" priority className="mt-10" />
        <div className="mt-[16dvh] flex w-full max-w-[16.125rem] flex-col gap-3">
          <form
            className="flex flex-col gap-6"
            onSubmit={(event) => {
              event.preventDefault();
              signIn({ login_hint: email });
            }}
          >
            <LineInput
              type="email"
              required
              aria-label="email"
              placeholder="email"
              autoComplete="email"
              lineClassName="text-secondary"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit" className="btn btn-secondary">
              continue
            </button>
          </form>
          <p className="font-bold">or</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => signIn({ connection: "google-oauth2" })}
          >
            continue with Google
          </button>
          {error && (
            <p role="alert" className="text-sm font-bold">
              {error}
            </p>
          )}
        </div>
      </Screen>
    </PageTransition>
  );
}
