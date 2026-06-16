import Link from "next/link";
import Image from "next/image";
import logoImg from "@/public/public/logo.png";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface px-6 py-8 md:px-8">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src={logoImg}
            alt="JobPilot Logo"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Right: Policy Links */}
        <div className="flex items-center gap-6 text-xs font-medium text-text-secondary md:gap-8">
          <Link href="/dashboard" className="transition-colors hover:text-accent">
            Dashboard
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-accent">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-accent">
            Terms & Condition
          </Link>
        </div>
      </div>
    </footer>
  );
}
