"use client";

// ─── ProjectsGrid ─────────────────────────────────────────────────
// Staggered grid of project cards with hover lift effect.
// Tag filter bar at the top lets users narrow by project category.

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import projects from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

// Collect unique tags across all projects
const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

export default function ProjectsGrid() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered = useMemo(
    () =>
      activeTag === "All"
        ? projects
        : projects.filter((p) => p.tags.includes(activeTag)),
    [activeTag]
  );

  return (
    <>
      {/* Page heading */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mb-10"
      >
        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
          Work
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
          Projects
        </h1>
        <p className="mt-3 text-muted-foreground max-w-xl leading-relaxed">
          A collection of full-stack apps, machine learning experiments, and
          open-source work.
        </p>
      </motion.div>

      {/* Tag filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-10"
        role="group"
        aria-label="Filter by tag"
      >
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-mono transition-colors duration-150",
              activeTag === tag
                ? "bg-foreground text-background border-foreground"
                : "text-muted-foreground hover:text-foreground hover:border-foreground/40"
            )}
            aria-pressed={activeTag === tag}
          >
            {tag}
          </button>
        ))}
      </motion.div>

      {/* Project cards grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: "easeOut" }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
