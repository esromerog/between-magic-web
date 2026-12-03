import type { Metadata, Viewport } from "next";
import { Indie_Flower, Instrument_Sans, Jua } from "next/font/google";
import { Suspense } from "react";
import DesktopGate from "@/app/components/desktop-gate";
import LoadingScreen from "@/app/components/loading-screen";
import SpacetimeProvider from "@/app/lib/spacetime-provider";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});
const jua = Jua({ weight: "400", subsets: ["latin"], variable: "--font-jua" });
const indieFlower = Indie_Flower({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-indie-flower",
});

export const metadata: Metadata = {
  title: "bommo",
  description: "Build and conquer this world",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f8eddb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="bommo"
      className={`${instrumentSans.variable} ${jua.variable} ${indieFlower.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-base-100 font-sans text-base-content">
        {/* The wobble used by .sketch and .btn in globals.css */}
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id="sketch" x="-5%" y="-10%" width="110%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="1"
              seed="4"
            />
            <feDisplacementMap
              in="SourceGraphic"
              scale="2.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        <Suspense fallback={<LoadingScreen />}>
          <DesktopGate>
            <SpacetimeProvider>{children}</SpacetimeProvider>
          </DesktopGate>
        </Suspense>
      </body>
    </html>
  );
}
