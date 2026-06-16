"use client";

import { useState, use, useEffect } from "react";
import { signInWithOAuthAction } from "@/actions/auth";
import { Loader2, AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logoImg from "@/public/public/logo.png";
import posthog from "posthog-js";

type Props = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default function LoginPage({ searchParams }: Props) {
  const resolvedParams = use(searchParams);
  const [loadingProvider, setLoadingProvider] = useState<"google" | "github" | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (resolvedParams.error) {
      if (resolvedParams.error === "auth_exchange_failed") {
        setErrorMessage("We couldn't verify your session. Please try logging in again.");
      } else if (resolvedParams.error === "login_failed") {
        setErrorMessage("Authentication failed. Please verify your credentials or try a different provider.");
      } else {
        setErrorMessage("An unexpected error occurred during authentication.");
      }
    }
  }, [resolvedParams.error]);

  const handleOAuthLogin = async (provider: "google" | "github") => {
    setLoadingProvider(provider);
    setErrorMessage(null);

    // Track the initiation event
    posthog.capture("oauth_login_initiated", { provider });

    try {
      const result = await signInWithOAuthAction(provider);
      if (result.success && result.url) {
        window.location.href = result.url;
      } else {
        setErrorMessage(result.error || "Failed to initiate login. Please try again.");
        setLoadingProvider(null);
      }
    } catch (err) {
      setErrorMessage("An unexpected connection error occurred.");
      setLoadingProvider(null);
    }
  };


  return (
    <div className="flex min-h-screen flex-col lg:flex-row bg-background">
      {/* Left Pane - CTA & Features (visible on lg screens) */}
      <div className="relative hidden w-full lg:flex lg:w-1/2 flex-col justify-between p-12 bg-overlay-dark text-white overflow-hidden">
        {/* Background Mesh Gradient Blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[130px]" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-info/20 blur-[100px]" />

        {/* Top Header */}
        <div className="flex items-center gap-3">
          <Image src={logoImg} alt="JobPilot Logo" className="h-10 w-auto object-contain" />
        </div>

        {/* Center Content / CTA */}
        <div className="max-w-xl space-y-8 my-auto">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-light border border-accent/20">
              Agent-Powered Job Hunting
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">
              Discover, score, and research your matches automatically.
            </h1>
            <p className="text-base text-text-muted leading-relaxed">
              Stop spending hours scrolling through job descriptions. Let our AI assistant match roles to your resume and build structured dossiers for interview prep.
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-success/10 p-2 text-success shrink-0 mt-0.5">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Matching Score using AI</h3>
                <p className="text-sm text-text-muted">Get a precise compatibility score from 0-100 on every discovery.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-success/10 p-2 text-success shrink-0 mt-0.5">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Browser-Agent Company Dossier</h3>
                <p className="text-sm text-text-muted">AI web-browsing extracts company culture, stack, and interview talking points.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-success/10 p-2 text-success shrink-0 mt-0.5">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Resume Text Parsing</h3>
                <p className="text-sm text-text-muted">Upload your resume PDF and auto-fill your profile in a single click.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-xs text-text-muted">
          &copy; {new Date().getFullYear()} JobPilot. All rights reserved.
        </div>
      </div>

      {/* Right Pane - Sign In Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-background relative overflow-hidden">
        {/* Background Mesh Gradient for mobile/tablet */}
        <div className="absolute top-0 right-0 -z-10 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[100px] lg:hidden" />
        
        <div className="mx-auto w-full max-w-[440px] space-y-8">
          {/* Logo header (only visible on mobile/tablet) */}
          <div className="flex items-center justify-between lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <Image src={logoImg} alt="JobPilot Logo" className="h-8 w-auto object-contain" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          {/* Desktop/Tablet Home link */}
          <div className="hidden lg:flex justify-start">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to homepage
            </Link>
          </div>

          {/* Login Card */}
          <div className="rounded-2xl border border-border bg-surface p-8 shadow-xl relative">
            <div className="flex flex-col items-center text-center space-y-6">
              {/* Logo (centered above form) */}
              <div className="h-12 w-auto relative">
                <Image src={logoImg} alt="JobPilot Logo" className="h-10 w-auto object-contain" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-text-darkest">
                  Sign In to JobPilot
                </h2>
                <p className="text-sm text-text-secondary">
                  Choose a provider to access your profile and matches
                </p>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-800 animate-fadeIn">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                <p>{errorMessage}</p>
              </div>
            )}

            {/* OAuth Actions */}
            <div className="mt-8 space-y-4">
              <button
                onClick={() => handleOAuthLogin("google")}
                disabled={loadingProvider !== null}
                className="relative flex w-full items-center justify-center gap-3 rounded-md border border-border bg-surface px-4 py-3 text-sm font-semibold text-text-primary transition-all duration-200 hover:bg-surface-secondary focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50 cursor-pointer shadow-sm"
              >
                {loadingProvider === "google" ? (
                  <Loader2 className="h-5 w-5 animate-spin text-text-secondary" />
                ) : (
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                )}
                <span>Continue with Google</span>
              </button>

              <button
                onClick={() => handleOAuthLogin("github")}
                disabled={loadingProvider !== null}
                className="relative flex w-full items-center justify-center gap-3 rounded-md bg-text-darkest px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-opacity-90 focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50 cursor-pointer shadow-sm"
              >
                {loadingProvider === "github" ? (
                  <Loader2 className="h-5 w-5 animate-spin text-white" />
                ) : (
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                )}
                <span>Continue with GitHub</span>
              </button>
            </div>
          </div>

          {/* Secure details */}
          <p className="text-center text-xs text-text-muted max-w-xs mx-auto">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
