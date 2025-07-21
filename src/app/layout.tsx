import type { Metadata } from "next";
import { Sora, Geist_Mono } from "next/font/google";
import "./globals.css";
//Analytics
import { SpeedInsights } from "@vercel/speed-insights/next";
import { UmamiAnalytics } from "@/components/UmamiAnalytics";
//Navbar
import Navbar from "@/components/Navbar";
import { ModalProvider } from "@/components/ui/animated-modal";
//Footer
import Footer from "@/components/Footer";
//Dark mode
import { ThemeProvider } from "@/components/theme/ThemeProviders";
//Fonts =====
//Sora font
const soraFont = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});
// Geist Mono
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
//Metadata
export const metadata: Metadata = {
  title: "Vivek Sham",
  description: "Vivek's Portfolio",
};
//Layout component
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${soraFont.variable} ${geistMono.variable} antialiased font-[family-name:var(--font-geist-mono)] relative`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ModalProvider>
            <Navbar />
            {children}
            <Footer />
          </ModalProvider>
        </ThemeProvider>
        <UmamiAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
