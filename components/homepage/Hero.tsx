"use client";

import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <div className="w-full flex flex-col">
      {/* Top Hero content with mesh gradient */}
      <section className="relative isolate overflow-hidden px-6 py-20 text-center md:px-8 md:py-32">
        {/* Mesh Gradient Blobs */}
        <div className="absolute top-0 left-1/2 -z-10 h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]" />
        <div className="absolute top-1/4 left-1/4 -z-10 h-[300px] w-[500px] rounded-full bg-info/12 blur-[90px]" />
        <div className="absolute bottom-1/4 right-1/4 -z-10 h-[350px] w-[550px] rounded-full bg-accent-light/40 blur-[110px]" />

        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-text-darkest sm:text-5xl md:text-6xl md:leading-[1.1]">
            Job hunting is hard.
            <br />
            <span className="text-text-darkest">Your tools shouldn't be.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-text-secondary sm:text-lg md:text-xl">
            Stop applying blind. JobPilot finds the jobs, researches the companies,
            and gives you everything you need to stand out.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-text-darkest px-6 text-sm font-medium text-white transition-colors hover:bg-opacity-90 w-full sm:w-auto"
            >
              Get Started
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 5L19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-surface px-6 text-sm font-medium text-text-primary transition-colors hover:bg-surface-secondary w-full sm:w-auto"
            >
              Find Your First Match
            </Link>
          </div>
        </div>
      </section>

      {/* Horizontal Divider Line */}
      <div className="border-t border-border w-full" />

      {/* Bottom Hero screenshot section with light background */}
      <section className="bg-surface-secondary px-6 py-16 md:px-8 md:py-20 text-center border-b border-border">
        <div className="mx-auto max-w-5xl px-2">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
            {/* Browser Header Bar */}
            <div className="flex h-11 w-full items-center border-b border-border bg-surface-secondary px-4">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#FF5F56]"></span>
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E]"></span>
                <span className="h-3 w-3 rounded-full bg-[#27C93F]"></span>
              </div>
              <div className="mx-auto flex h-7 w-full max-w-md items-center justify-center rounded-md border border-border bg-surface px-3 text-xs text-text-muted">
                jobpilot.ai/dashboard
              </div>
            </div>
            {/* Screenshot Area */}
            <div className="relative w-full overflow-hidden bg-surface">
              <Image
                src="/public/images/dashboard-demo.png"
                alt="JobPilot Dashboard Demo"
                width={2004}
                height={1250}
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
