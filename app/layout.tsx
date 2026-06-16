import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { createInsforgeServer } from "@/lib/insforge-server";
import { PHProvider } from "@/app/providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JobPilot | AI-Powered Job Hunt Assistant",
  description: "Discover, score, and research tech jobs with your AI agent.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let userId: string | null = null;
  try {
    const insforge = await createInsforgeServer();
    const { data } = await insforge.auth.getCurrentUser();
    userId = data?.user?.id || null;
  } catch (error: any) {
    if (error?.digest === "DYNAMIC_SERVER_USAGE" || error?.message?.includes("Dynamic server usage")) {
      throw error;
    }
    console.error("[layout] Failed to fetch session for PostHog identification", error);
  }

  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PHProvider userId={userId}>{children}</PHProvider>
      </body>
    </html>
  );
}

