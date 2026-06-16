"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { signOutAction } from "@/actions/auth";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { insforge } from "@/lib/insforge-client";

export default function DashboardPage() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState<boolean>(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      // Fetch user ID to associate with signout event
      const { data } = await insforge.auth.getCurrentUser();
      const userId = data?.user?.id || null;
      posthog.capture("user_signed_out", { userId });

      const result = await signOutAction();
      if (result.success) {
        // Force a full reload to clear any server/client session state
        window.location.href = "/login";
      } else {
        alert(result.error || "Failed to sign out. Please try again.");
        setIsSigningOut(false);
      }
    } catch (error) {
      console.error("[dashboard/handleSignOut]", error);
      alert("An unexpected error occurred during sign out.");
      setIsSigningOut(false);
    }
  };


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-xl">
          <h2 className="text-base font-semibold text-text-primary mb-2">
            Dashboard
          </h2>
          <p className="text-sm font-medium text-text-secondary mb-6 leading-relaxed">
            Dashboard setup is next after the foundation auth flow is complete.
          </p>
          <button
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="text-sm font-semibold text-text-dark hover:text-accent transition-colors disabled:opacity-50 cursor-pointer focus:outline-none"
          >
            {isSigningOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </main>
    </div>
  );
}
