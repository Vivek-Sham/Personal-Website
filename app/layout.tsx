import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

import { SpeedInsights } from "@vercel/speed-insights/next";
import { UmamiAnalytics } from "@/components/UmamiAnalytics";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { ThemeProvider } from "@/components/theme/ThemeProviders";

/* ─── Fonts ─────────────────────────────────────────────────────── */

// Body / UI font — clean sans-serif
const interFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Code / accent font — monospace for name and labels
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

/* ─── Metadata ──────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: "Vivek Sham",
  description:
    "Software developer focused on web development, full-stack engineering, and AI technologies.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
  ],
};

/* ─── Root Layout ───────────────────────────────────────────────── */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="bg-background"
    >
      <body
        className={`${interFont.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
        <UmamiAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
