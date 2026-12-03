"use client";

// The QR entry point and the boba flow: intro, name, job and review as one
// vertical, snapping scroll that starts at the intro, with how to play above it.
// Each step appears once the one before it is filled in.
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { useRouter } from "next/navigation";
import { useReducer } from "spacetimedb/react";
import { drinkTypeOf } from "@/app/lib/drink-types";
import { useCharacterFromUrl, useGame } from "@/app/lib/game-context";
import { reducers } from "@/app/lib/module_bindings";
import { useSendToWorld } from "@/app/lib/world";
import type { Job } from "@/app/lib/module_bindings/types";
import { signInPath, useRedirect } from "@/app/lib/navigation";
import { isValidName } from "@/app/lib/profanity";
import { PageTransition } from "@/app/components/transitions";
import HowToPlayStep from "./how-to-play-step";
import IntroStep from "./intro-step";
import JobStep from "./job-step";
import NameStep from "./name-step";
import ReviewStep from "./review-step";

export default function BommoFlow() {
  const character = useCharacterFromUrl();
  const { isSignedIn } = useGame();
  const router = useRouter();
  const { characterId } = character;
  const world = `/bommo/${characterId}/world`;

  const registerCharacter = useReducer(reducers.registerCharacter);
  const sendToWorld = useSendToWorld();

  const [name, setName] = useState("");
  const [job, setJob] = useState<Job["tag"]>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();

  const scroller = useRef<HTMLElement>(null);
  const howToPlay = useRef<HTMLElement>(null);
  const intro = useRef<HTMLElement>(null);
  const nameStep = useRef<HTMLElement>(null);
  const jobStep = useRef<HTMLElement>(null);
  const reviewStep = useRef<HTMLElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);

  const nameReady = isValidName(name);

  // Next.js keeps hidden screens' state, so reset it on the way out.
  useLayoutEffect(() => () => setSaving(false), []);

  // Start below how to play. (Also when a hidden screen comes back at the top.)
  useLayoutEffect(() => {
    if (intro.current && scroller.current!.scrollTop < intro.current.offsetTop) {
      intro.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, []);

  // While saving, `registered` flips before we have moved to the next screen.
  const leaveTo = !saving && character.registered && world;
  useRedirect(leaveTo);
  if (leaveTo) return null;

  // Smooth or instant comes from the scroller's CSS (reduced motion).
  function scrollTo(step: RefObject<HTMLElement | null>) {
    nameInput.current?.blur(); // closes the phone keyboard
    step.current?.scrollIntoView({ block: "start" });
  }

  // Saves the character, then goes where `next` says.
  async function save(next: () => Promise<string>, transitionTypes?: string[]) {
    if (!job || !nameReady) return;
    setSaving(true);
    setError(undefined);
    try {
      await registerCharacter({ characterId, name: name.trim(), job: { tag: job } });
      router.push(await next(), { transitionTypes });
    } catch (e) {
      setError((e as Error).message);
      setSaving(false);
    }
  }

  return (
    <PageTransition>
      <main
        ref={scroller}
        data-drink={drinkTypeOf(character)}
        className="relative h-dvh snap-y snap-mandatory overflow-y-auto overscroll-contain bg-base-100 [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        <HowToPlayStep ref={howToPlay} onBack={() => scrollTo(intro)} />
        <IntroStep
          ref={intro}
          character={character}
          onHowToPlay={() => scrollTo(howToPlay)}
          onNext={() => scrollTo(nameStep)}
        />
        <NameStep
          ref={nameStep}
          inputRef={nameInput}
          name={name}
          onChange={setName}
          onNext={() => scrollTo(jobStep)}
        />
        {nameReady && (
          <JobStep
            ref={jobStep}
            job={job}
            onChange={setJob}
            onNext={() => scrollTo(reviewStep)}
          />
        )}
        {nameReady && job && (
          <ReviewStep
            ref={reviewStep}
            character={character}
            name={name}
            job={job}
            saving={saving}
            error={error}
            onEditName={() => {
              scrollTo(nameStep);
              nameInput.current?.focus({ preventScroll: true });
            }}
            onEditJob={() => scrollTo(jobStep)}
            // The review card grows into the world screen (container transform)
            onAddToWorld={() =>
              save(async () => {
                await sendToWorld(characterId);
                return world;
              })
            }
            onSave={() =>
              save(
                async () =>
                  isSignedIn ? "/collection" : signInPath("/collection"),
                ["nav-forward"],
              )
            }
          />
        )}
      </main>
    </PageTransition>
  );
}
