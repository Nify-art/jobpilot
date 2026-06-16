"use client";

import Image from "next/image";

export function Testimonial() {
  return (
    <section className="bg-surface px-6 py-20 text-center md:px-8 md:py-24 border-t border-border">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Success Stories Subtitle */}
        <span className="text-xs font-bold uppercase tracking-wider text-accent">
          Success Stories
        </span>

        {/* Large Quote */}
        <blockquote className="text-xl font-medium leading-relaxed text-text-darkest sm:text-2xl md:text-3xl">
          “I used to spend my evenings copy-pasting resumes. Now I open my
          dashboard to see interviews waiting. It feels like cheating. Had 3
          offers on the table simultaneously.”
        </blockquote>

        {/* Author details */}
        <div className="flex items-center justify-center gap-3">
          <div className="overflow-hidden rounded-full border border-border">
            <Image
              src="/public/images/user-icon.png"
              alt="Tom Wilson avatar"
              width={40}
              height={40}
              className="h-10 w-10 object-cover"
            />
          </div>
          <div className="text-left">
            <div className="text-sm font-bold text-text-darkest">Tom Wilson</div>
            <div className="text-xs text-text-secondary font-medium">Junior Developer</div>
          </div>
        </div>
      </div>
    </section>
  );
}
