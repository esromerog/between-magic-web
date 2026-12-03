import type { NextRequest } from "next/server";
import { auth0 } from "@/app/lib/auth0";

// Mounts /auth/login, /auth/logout and /auth/callback, and keeps the session
// cookie fresh.
export async function proxy(request: NextRequest) {
  return await auth0.middleware(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
