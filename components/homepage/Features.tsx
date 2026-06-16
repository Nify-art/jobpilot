"use client";

import { useState } from "react";
import Image from "next/image";

export function ManageFeatures() {
  const [activeTab, setActiveTab] = useState(0);

  const manageFeatures = [
    {
      title: "Find jobs that actually fit",
      description:
        "Search by title and location or paste a job link. Get matched roles you can quickly scan.",
    },
    {
      title: "Know the Company Before You Apply",
      description:
        "Stop guessing what a company is about. JobPilot browses their site and gives you everything you need to apply with confidence.",
    },
    {
      title: "Keep track of every application",
      description:
        "Keep a clear view of every job you've found, tailored. Your activity and progress all stay in one simple place.",
    },
  ];

  return (
    <section className="bg-surface px-6 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Text & Tabs */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-text-darkest sm:text-4xl">
              Manage Your Job Search With Ease
            </h2>
            <div className="flex flex-col gap-4">
              {manageFeatures.map((feat, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`flex flex-col items-start border-l-4 py-3 pl-5 text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-accent bg-accent-muted/40"
                        : "border-border hover:border-text-muted hover:bg-surface-secondary/50"
                    }`}
                  >
                    <span
                      className={`text-base font-semibold transition-colors duration-150 ${
                        isActive ? "text-text-darkest font-bold" : "text-text-secondary"
                      }`}
                    >
                      {feat.title}
                    </span>
                    <span
                      className={`mt-2 text-sm leading-relaxed transition-colors duration-150 ${
                        isActive ? "text-text-dark" : "text-text-secondary/85"
                      }`}
                    >
                      {feat.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Screenshot */}
          <div className="flex items-center justify-center">
            <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-surface-secondary p-2 shadow-lg transition-transform hover:scale-[1.01] duration-300">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/public/images/jobs-lists.png"
                  alt="Jobs list matching preview"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ConfidenceFeatures() {
  const [activeTab, setActiveTab] = useState(0);

  const confidenceFeatures = [
    {
      title: "Understand your match score",
      description:
        "See how your profile lines up with each role before you apply. Get a clear breakdown of what fits and what's missing.",
    },
    {
      title: "AI-Powered Job Matching",
      description:
        "Stop guessing which jobs are worth applying to. JobPilot scores every role against your actual skills so you focus on the ones that matter.",
    },
    {
      title: "Focus on the right roles",
      description:
        "Filter out low fit jobs and stay on the ones that actually matter. Spend less time sorting and more time applying.",
    },
  ];

  return (
    <section className="bg-surface px-6 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Terminal Graphic */}
          <div className="order-2 flex items-center justify-center lg:order-1">
            <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-[#131316] p-2 shadow-lg transition-transform hover:scale-[1.01] duration-300">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/public/images/agnet-log.png"
                  alt="Agent processing logs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="rounded-lg object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Text List with Interactivity */}
          <div className="order-1 space-y-8 lg:order-2">
            <h2 className="text-3xl font-bold tracking-tight text-text-darkest sm:text-4xl">
              Apply With More Confidence, Every Time
            </h2>
            <div className="flex flex-col gap-4">
              {confidenceFeatures.map((feat, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`flex flex-col items-start border-l-4 py-3 pl-5 text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-accent bg-accent-muted/40"
                        : "border-border hover:border-text-muted hover:bg-surface-secondary/50"
                    }`}
                  >
                    <span
                      className={`text-base font-semibold transition-colors duration-150 ${
                        isActive ? "text-text-darkest font-bold" : "text-text-secondary"
                      }`}
                    >
                      {feat.title}
                    </span>
                    <span
                      className={`mt-2 text-sm leading-relaxed transition-colors duration-150 ${
                        isActive ? "text-text-dark" : "text-text-secondary/85"
                      }`}
                    >
                      {feat.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
