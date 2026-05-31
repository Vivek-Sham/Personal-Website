"use client";

// ─── ProjectCard ──────────────────────────────────────────────────
// Individual project card: image, title, description, tech badges,
// and live / GitHub links. Lifts on hover via Framer Motion.

import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex flex-col h-full rounded-md border bg-card overflow-hidden"
    >
      {/* Project image */}
      <div className="relative aspect-video w-full overflow-hidden bg-accent/20">
        <Image
          src={project.image || "/project/Default.webp"}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Title + year */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-medium text-sm leading-snug">{project.name}</h2>
          {project.year && (
            <span className="shrink-0 text-xs font-mono text-muted-foreground">
              {project.year}
            </span>
          )}
        </div>

        {/* Tags */}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent/50 px-2 py-0.5 text-xs text-muted-foreground font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        {project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1 border-t">
            {project.techStack.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded border bg-accent/20 px-2 py-1 text-xs text-muted-foreground"
              >
                {tech.name === "Vercel" ? (
                  <span className="text-xs font-bold">&#9650;</span>
                ) : (
                  tech.icon && (
                    <tech.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  )
                )}
                {tech.name}
              </div>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center justify-between pt-1">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
            >
              View live &uarr;
            </a>
          ) : (
            <span />
          )}

          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
            >
              GitHub &uarr;
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
