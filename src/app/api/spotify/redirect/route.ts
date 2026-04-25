import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  getAppUrl,
  getSpotifyCredentials,
  getSpotifyRedirectUri,
} from "@/lib/spotify/config";

/**
 * Public origin for Location headers. Do not use request.nextUrl.origin behind
 * Caddy/nginx — the upstream often sees http://127.0.0.1:3000 and redirects break.
 */
function redirectUrl(path: string) {
  return new URL(path, `${getAppUrl()}/`);
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const err = searchParams.get("error");
  if (err) {
    return NextResponse.redirect(
      redirectUrl(`/?error=${encodeURIComponent(err)}`)
    );
  }

  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const cookieStore = await cookies();
  const expected = cookieStore.get("spotify_oauth_state")?.value;
  cookieStore.delete("spotify_oauth_state");

  if (!code || !state || !expected || state !== expected) {
    return NextResponse.redirect(redirectUrl("/?error=invalid_state"));
  }

  const { id, secret } = getSpotifyCredentials();
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: getSpotifyRedirectUri(),
  });

  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
    },
    body: body.toString(),
  });

  if (!tokenRes.ok) {
    return NextResponse.redirect(redirectUrl("/?error=token_exchange"));
  }

  const tokenJson = (await tokenRes.json()) as {
    access_token: string;
    refresh_token?: string;
    expires_in: number;
  };

  const secure = process.env.NODE_ENV === "production";
  cookieStore.set("spotify_access_token", tokenJson.access_token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: tokenJson.expires_in,
  });

  if (tokenJson.refresh_token) {
    cookieStore.set("spotify_refresh_token", tokenJson.refresh_token, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return NextResponse.redirect(redirectUrl("/generate?connected=1"));
}
