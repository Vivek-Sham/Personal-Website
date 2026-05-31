import type { Metadata } from "next";
import { Oswald, Open_Sans } from "next/font/google";
import "./globals.css";
//Navbar
import Navbar from "@/components/Navbar";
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
      <body className="font-mono">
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
      </body>
    </html>
  );
}
