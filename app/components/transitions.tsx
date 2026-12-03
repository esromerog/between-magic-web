import { ViewTransition, type ReactNode } from "react";

// Material 3 transition patterns, using React's <ViewTransition>. The CSS is in
// app/globals.css. Guide: node_modules/next/dist/docs/01-app/02-guides/view-transitions.md

const directional = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
};

// Forward and backward: wrap a page, then give links to it
// transitionTypes={["nav-forward"]} or ["nav-back"].
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      <div className="flex flex-1 flex-col">{children}</div>
    </ViewTransition>
  );
}

// Container transform: two elements with the same name on two pages morph into
// each other.
export function ContainerTransform({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition name={name} share="container" default="none">
      {children}
    </ViewTransition>
  );
}

// An element that glides from its place on one page to its place on the next.
export function SharedElement({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition name={name} share="auto" default="none">
      {children}
    </ViewTransition>
  );
}

// Shared names, so both ends of a transform stay in step.
export const panelName = (drink: string) => `drink-panel-${drink}`;
export const bommoName = (characterId: number) => `bommo-${characterId}`;
