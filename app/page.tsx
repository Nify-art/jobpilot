import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/homepage/Hero";
import { ManageFeatures, ConfidenceFeatures } from "@/components/homepage/Features";
import { Testimonial } from "@/components/homepage/Testimonial";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Centered Page Framing Container */}
      <div className="mx-auto my-6 flex w-full max-w-[1440px] flex-col border border-border bg-surface shadow-sm rounded-2xl overflow-hidden flex-grow">
        <main className="flex-grow">
          {/* 1. Hero Section */}
          <Hero />

          {/* Stripe Divider 1 */}
          <div className="h-12 bg-stripes border-t border-b border-border" />

          {/* 2. Manage Features Section */}
          <ManageFeatures />

          {/* Stripe Divider 2 */}
          <div className="h-12 bg-stripes border-t border-b border-border" />

          {/* 3. Confidence Features Section */}
          <ConfidenceFeatures />

          {/* Stripe Divider 3 */}
          <div className="h-12 bg-stripes border-t border-b border-border" />

          {/* 4. Testimonial Section */}
          <Testimonial />

          {/* Stripe Divider 4 */}
          <div className="h-12 bg-stripes border-t border-b border-border" />

          {/* 5. Bottom CTA Section */}
          <section className="relative isolate overflow-hidden px-6 py-20 text-center md:px-8 md:py-24">
            {/* Mesh Gradient Blobs */}
            <div className="absolute top-1/2 left-1/2 -z-10 h-[350px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[100px]" />
            <div className="absolute top-1/2 left-1/4 -z-10 h-[250px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-info/12 blur-[80px]" />

            <div className="mx-auto max-w-4xl space-y-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-text-darkest sm:text-4xl">
                Your next job search can feel a lot
                <br />
                <span className="text-text-darkest">less overwhelming</span>
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                Set up your profile, upload your resume, and start finding matches in minutes.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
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
        </main>

        {/* Stripe Divider 5 */}
        <div className="h-12 bg-stripes border-t border-b border-border" />

        <Footer />
      </div>
    </div>
  );
}