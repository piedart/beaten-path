export const SPOTIFY_SCOPES = [
  "user-read-email",
  "user-top-read",
] as const;

export function getAppUrl(): string {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  // Local dev: use http; production must set NEXT_PUBLIC_APP_URL (e.g. https://torv.io)
  return "http://localhost:3000";
}

export function getSpotifyRedirectUri(): string {
  return `${getAppUrl()}/api/spotify/redirect`;
}

export function getSpotifyCredentials(): { id: string; secret: string } {
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !secret) {
    throw new Error("Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET");
  }
  return { id, secret };
}
