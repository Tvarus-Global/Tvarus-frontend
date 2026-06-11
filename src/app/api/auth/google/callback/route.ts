import { NextResponse } from "next/server";

// ============================================
// Google OAuth Callback API Handler
// ============================================

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  // Handle any OAuth error passed from Google
  if (error) {
    console.error("Google OAuth authorization error:", error);
    return NextResponse.redirect(
      new URL(`/login/patient?error=${encodeURIComponent(error)}`, request.url)
    );
  }

  if (!code) {
    console.error("No authorization code provided by Google");
    return NextResponse.redirect(
      new URL("/login/patient?error=no_code_provided", request.url)
    );
  }

  try {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const redirectUri = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI;

    if (!clientId || !clientSecret || !redirectUri) {
      console.error("Missing Google OAuth environment variables in runtime");
      return NextResponse.redirect(
        new URL("/login/patient?error=configuration_error", request.url)
      );
    }

    // 1. Exchange authorization code for tokens
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error("Token exchange failed:", errorText);
      return NextResponse.redirect(
        new URL("/login/patient?error=token_exchange_failed", request.url)
      );
    }

    const tokens = await tokenResponse.json();
    const accessToken = tokens.access_token;

    if (!accessToken) {
      console.error("No access token returned from Google");
      return NextResponse.redirect(
        new URL("/login/patient?error=no_access_token", request.url)
      );
    }

    // 2. Fetch user profile information using the access token
    const userResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!userResponse.ok) {
      console.error("Failed to retrieve user info from Google");
      return NextResponse.redirect(
        new URL("/login/patient?error=user_info_failed", request.url)
      );
    }

    const userInfo = await userResponse.json();

    // 3. Redirect to the client-side callback page with user details
    const callbackUrl = new URL("/auth/callback", request.url);
    callbackUrl.searchParams.set("email", userInfo.email || "");
    callbackUrl.searchParams.set("name", userInfo.name || "");
    callbackUrl.searchParams.set("avatar", userInfo.picture || "");
    callbackUrl.searchParams.set("id", userInfo.sub || "");
    // Store access token as mock bearer token for API Client
    callbackUrl.searchParams.set("token", accessToken);

    return NextResponse.redirect(callbackUrl);
  } catch (err) {
    console.error("Unhandled error during Google OAuth callback processing:", err);
    return NextResponse.redirect(
      new URL("/login/patient?error=oauth_internal_error", request.url)
    );
  }
}
