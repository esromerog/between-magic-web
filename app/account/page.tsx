"use client";

// Figma: "your account" (140:1261).
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0";
import DetailRow from "@/app/components/detail-row";
import Screen from "@/app/components/screen";
import { PageTransition } from "@/app/components/transitions";
import { useGame } from "@/app/lib/game-context";
import { signInPath, useRedirect } from "@/app/lib/navigation";

export default function Account() {
  const { isSignedIn, me } = useGame();
  const { user } = useUser(); // the Auth0 profile, for the email

  useRedirect(!isSignedIn && signInPath("/account"));
  if (!isSignedIn) return null;

  return (
    <PageTransition>
      <Screen>
        <Link
          href="/collection"
          transitionTypes={["nav-back"]}
          className="btn btn-outline min-w-34 self-start"
        >
          &lt; collection
        </Link>
        <h1 className="mt-6 font-display text-headline">your account</h1>
        <p>manage your account, change your email, or sign out</p>

        <div className="my-auto flex flex-col gap-2 py-8">
          <DetailRow label="username" value={me.name} />
          <DetailRow label="email" value={user?.email ?? ""} />
        </div>

        <div className="mx-auto flex w-full max-w-[16.125rem] flex-col items-center gap-3">
          {/* A full page load: /auth/logout is the Auth0 SDK's route */}
          <a href="/auth/logout" className="btn btn-outline w-full">
            sign out
          </a>
          <a href="mailto:e.romero@nyu.edu" className="min-h-6 underline">
            contact support
          </a>
        </div>
      </Screen>
    </PageTransition>
  );
}
