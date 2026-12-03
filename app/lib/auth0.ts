import { Auth0Client } from "@auth0/nextjs-auth0/server";

// Reads AUTH0_* and APP_BASE_URL from the environment.
export const auth0 = new Auth0Client();
