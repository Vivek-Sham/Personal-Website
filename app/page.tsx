// ─── Home Page ────────────────────────────────────────────────────
// Hero section, featured tech stack preview, and CTA links.
// No 3D — replaced with clean typographic layout + Framer Motion reveals.

import { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TechPreview from "@/components/home/TechPreview";
import CtaLinks from "@/components/home/CtaLinks";

export const metadata: Metadata = {
  title: "Vivek Sham",
  description:
    "Software developer focused on full-stack engineering, web development, and AI technologies.",
};

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6">
      <HeroSection />
      <TechPreview />
      <CtaLinks />
    </main>
  );
}
