"use client";

// The way into the game is a QR code on a drink, so computers get a QR code of
// the same page to continue on a phone. The app isn't started here: connecting
// would count as an open session and keep the phone out.
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react"; // https://github.com/zpao/qrcode.react
import { useSyncExternalStore, type ReactNode } from "react";
import logo from "@/app/assets/figma/logo.svg";
import LoadingScreen from "./loading-screen";

// A wide window with a mouse. Tablets and narrow windows get the app.
const desktop = "(min-width: 48rem) and (hover: hover) and (pointer: fine)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(desktop);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function DesktopGate({ children }: { children: ReactNode }) {
  // undefined while prerendering, where there is no device to ask
  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktop).matches,
    () => undefined,
  );

  if (isDesktop === undefined) return <LoadingScreen />;
  if (!isDesktop) return children;

  // Figma: "Desktop" (148:1408)
  return (
    <main className="flex flex-1 items-center justify-center gap-10 p-6">
      <QRCodeSVG
        value={window.location.href}
        size={267}
        level="M"
        fgColor="#12151a"
        bgColor="transparent"
        title="QR code to open this page on your phone"
        className="shrink-0"
      />
      <div className="flex w-[20.6875rem] flex-col">
        <Image src={logo} alt="bommo" priority className="ml-1" />
        <h1 className="mt-10 font-display text-headline">
          this game is only available on the mobile website!
        </h1>
        <p className="mt-1">scan the QR code with your phone to play</p>
      </div>
    </main>
  );
}
