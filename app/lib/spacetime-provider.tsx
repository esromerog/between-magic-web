"use client";

import { SpacetimeDBProvider } from "spacetimedb/react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import LoadingScreen from "@/app/components/loading-screen";
import SessionOpenScreen from "@/app/components/session-open-screen";
import { claimSavedCharacters } from "./guest-claim";
import { GameProvider } from "./game-context";
import { DbConnection } from "./module_bindings";
import { useNewestTab } from "./newest-tab";
import { isSessionOpenElsewhere } from "./session-check";

const databaseName =
  process.env.NEXT_PUBLIC_SPACETIMEDB_DATABASE ?? "between-magic-db";

// `npm run dev` uses the database on this computer (VS Code task "Run local
// database"); builds use maincloud. The local address follows the page's, so a
// phone on the same Wi-Fi reaches it too. Only call this in the browser.
function serverUri() {
  if (process.env.NEXT_PUBLIC_SPACETIMEDB_URI) {
    return process.env.NEXT_PUBLIC_SPACETIMEDB_URI;
  }
  if (process.env.NODE_ENV === "production") {
    return "wss://maincloud.spacetimedb.com";
  }
  return `ws://${window.location.hostname}:3001`;
}

// Signing in and out both reload the page, so the identity is picked once here.
export default function SpacetimeProvider({
  children,
}: {
  children: ReactNode;
}) {
  // undefined while asking the server, null for guests
  const [idToken, setIdToken] = useState<string | null>();
  const [error, setError] = useState<string>();
  const tab = useNewestTab();

  useEffect(() => {
    fetch("/api/spacetime-token")
      .then((response) => response.json())
      .then((data) => setIdToken(data.idToken))
      .catch((e) => setError(String(e)));
  }, []);

  // Taking the connection down with it is what lets the newer tab connect
  if (tab === "replaced") return <SessionOpenScreen />;
  if (tab === "claiming" || idToken === undefined) {
    return <LoadingScreen error={error} />;
  }
  return <Connection idToken={idToken}>{children}</Connection>;
}

function Connection({
  idToken,
  children,
}: {
  idToken: string | null;
  children: ReactNode;
}) {
  const [sessionOpen, setSessionOpen] = useState(false);

  const connectionBuilder = useMemo(() => {
    const uri = serverUri();
    const guestTokenKey = `between-magic-auth-token:${uri}/${databaseName}`;
    const token = () => idToken ?? localStorage.getItem(guestTokenKey);

    // The library retries by itself; each time it fails, find out whether
    // another session is the reason.
    function checkForOpenSession() {
      const current = token();
      if (!current) return;
      isSessionOpenElsewhere(uri, databaseName, current)
        .catch(() => false) // the server can't be reached at all
        .then(setSessionOpen);
    }

    return DbConnection.builder()
      .withUri(uri)
      .withDatabaseName(databaseName)
      .withToken(token() ?? undefined)
      .onConnect((connection, _identity, newToken) => {
        setSessionOpen(false);
        if (idToken) claimSavedCharacters(connection);
        else localStorage.setItem(guestTokenKey, newToken);
      })
      .onConnectError(checkForOpenSession)
      .onDisconnect(checkForOpenSession);
  }, [idToken]);

  return (
    <SpacetimeDBProvider connectionBuilder={connectionBuilder}>
      <GameProvider
        isSignedIn={idToken !== null}
        isSessionOpenElsewhere={sessionOpen}
      >
        {children}
      </GameProvider>
    </SpacetimeDBProvider>
  );
}
