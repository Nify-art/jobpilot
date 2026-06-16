"use server";

import { createInsforgeAuthActions } from "@/lib/insforge-server";
import { cookies } from "next/headers";

/**
 * Server Action to initiate OAuth sign-in with Google or GitHub.
 * Returns the OAuth redirect URL to the client.
 */
export async function signInWithOAuthAction(provider: "google" | "github") {
  try {
    const authActions = await createInsforgeAuthActions();
    const redirectTo = "http://localhost:3000/callback";

    const { data, error } = await authActions.signInWithOAuth(provider, {
      redirectTo,
      skipBrowserRedirect: true,
    });

    if (error) {
      console.error(`[actions/auth] OAuth initiation failed for ${provider}:`, error);
      return { success: false, error: error.message };
    }

    if (data?.url) {
      if (data.codeVerifier) {
        const cookieStore = await cookies();
        cookieStore.set("insforge_code_verifier", data.codeVerifier, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: 600, // 10 minutes
        });
      }
      return { success: true, url: data.url };
    }

    return { success: false, error: "OAuth URL was not generated" };
  } catch (err) {
    console.error("[actions/auth] signInWithOAuthAction error:", err);
    return { success: false, error: "Failed to initiate OAuth flow" };
  }
}

/**
 * Server Action to sign out the current user and clear cookies.
 */
export async function signOutAction() {
  try {
    const authActions = await createInsforgeAuthActions();
    const { error } = await authActions.signOut();

    if (error) {
      console.error("[actions/auth] Signout failed:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error("[actions/auth] signOutAction error:", err);
    return { success: false, error: "Failed to sign out" };
  }
}
