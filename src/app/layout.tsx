import type { Metadata } from "next";
import { Oswald, Open_Sans } from "next/font/google";
import "./globals.css";
//Analytics
import { SpeedInsights } from "@vercel/speed-insights/next";
import { UmamiAnalytics } from "@/components/UmamiAnalytics";
// Custom Cursor
import { CursorProvider } from "@/components/mouse/CursorContext";

//Navbar
import Navbar from "@/components/Navbar";
import { ModalProvider } from "@/components/ui/animated-modal";
//Footer
import Footer from "@/components/Footer";
//Dark mode
import { ThemeProvider } from "@/components/theme/ThemeProviders";
// === Fonts ===
// Oswald for headings
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--oswald",
});
// Open Sans for body text
const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--open-sans",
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
    <html
      lang="en"
      className={`${oswald.variable} ${openSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="font-mono relative flex flex-col min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CursorProvider>
            <ModalProvider>
              <Navbar />
              {children}
              <Footer />
            </ModalProvider>
          </CursorProvider>
        </ThemeProvider>
        <UmamiAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
