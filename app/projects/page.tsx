// ─── Projects Page ────────────────────────────────────────────────
// Lists all projects with animated cards, tag filters, and links.

import { Metadata } from "next";
import ProjectsGrid from "@/components/projects/ProjectsGrid";

export const metadata: Metadata = {
  title: "Vivek Sham | Projects",
  description: "A collection of projects spanning full-stack web apps and ML.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <ProjectsGrid />
    </main>
  );
}
