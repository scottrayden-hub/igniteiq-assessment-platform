import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "IgniteIQ — AI Readiness Assessment",
  description:
    "Discover how AI-ready your home services business is. Take our free assessment and get a personalized scorecard across People & Culture, Data & Systems, and AI Intelligence.",
  openGraph: {
    title: "How AI-Ready Is Your Business? | IgniteIQ",
    description:
      "Free AI Readiness Assessment for home services companies. Get your personalized scorecard in 10 minutes.",
    url: "https://app.igniteiq.com",
    siteName: "IgniteIQ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-inter antialiased">
          <Providers>{children}</Providers>
        </body>
    </html>
  );
}
