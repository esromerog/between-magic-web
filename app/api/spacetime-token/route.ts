import { auth0 } from "@/app/lib/auth0";

// SpacetimeDB signs a player in with their Auth0 ID token. The browser asks
// for it here; `idToken` is null for guests.
// https://spacetimedb.com/docs/core-concepts/authentication/Auth0
export async function GET() {
  let session = await auth0.getSession();

  if (session && isExpired(session.tokenSet.idToken)) {
    try {
      await auth0.getAccessToken({ refresh: true }); // also renews the ID token
      session = await auth0.getSession();
    } catch {
      session = null;
    }
  }

  const idToken = session?.tokenSet.idToken;

  return Response.json(
    { idToken: idToken && !isExpired(idToken) ? idToken : null },
    { headers: { "Cache-Control": "no-store" } },
  );
}

// Only reads the expiry date. SpacetimeDB is what verifies the token.
function isExpired(jwt: string | undefined) {
  if (!jwt) return true;
  const payload = Buffer.from(jwt.split(".")[1], "base64url").toString();
  return JSON.parse(payload).exp * 1000 < Date.now() + 60_000;
}
