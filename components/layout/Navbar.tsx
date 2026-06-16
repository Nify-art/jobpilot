"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logoImg from "@/public/public/logo.png";

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Find Jobs", href: "/find-jobs" },
    { label: "Profile", href: "/profile" },
  ];

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-border bg-surface px-6 md:px-8">
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center relative">
        {/* Left: Logo Container */}
        <div className="flex flex-1 justify-start">
          <Link href="/" className="flex items-center">
            <Image
              src={logoImg}
              alt="JobPilot Logo"
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Center: Nav links */}
        <nav className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${isActive ? "text-accent" : "text-text-secondary"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA Button Container */}
        <div className="flex flex-1 justify-end">
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-md bg-text-darkest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-opacity-90"
          >
            Start for free
          </Link>
        </div>
      </div>
    </header>
  );
}
