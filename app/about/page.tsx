// ─── About Page ───────────────────────────────────────────────────
// Four sections: Bio narrative, Career timeline, Core competencies,
// and a full technology toolkit.

import { Metadata } from "next";
import AboutBio from "@/components/about/AboutBio";
import CareerTimeline from "@/components/about/CareerTimeline";
import Competencies from "@/components/about/Competencies";
import Toolkit from "@/components/about/Toolkit";

export const metadata: Metadata = {
  title: "Vivek Sham | About",
  description:
    "Background, career timeline, core competencies, and technology toolkit.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 space-y-24">
      <AboutBio />
      <CareerTimeline />
      <Competencies />
      <Toolkit />
    </main>
  );
}
