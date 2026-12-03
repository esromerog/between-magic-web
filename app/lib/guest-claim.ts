// A guest's characters belong to their anonymous SpacetimeDB identity. Before
// signing in they register a secret code (createGuestClaim); the signed-in
// connection then trades it back for those characters (claimGuestCharacters).
import type { DbConnection } from "./module_bindings";

const KEY = "bommo-guest-claim";

export function newClaimCode() {
  // Not crypto.randomUUID: that one needs https, so it fails on a LAN address.
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function saveClaimCode(code: string) {
  localStorage.setItem(KEY, code);
}

// Called every time a signed-in connection opens.
export function claimSavedCharacters(connection: DbConnection) {
  const code = localStorage.getItem(KEY);
  if (!code) return;
  connection.reducers
    .claimGuestCharacters({ code })
    .then(() => localStorage.removeItem(KEY))
    .catch((error) => console.error("Couldn't claim guest characters", error));
}
