"use client";

// ─── TechPreview ──────────────────────────────────────────────────
// Compact scrolling row of tech icons shown on the home page.
// Full toolkit is available on the About page.

import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { technologies } from "@/data/technologies";
import SvgIcon from "@/components/SvgIcon";

// Flatten all tech items into a single list for the home preview
const allTech = technologies.flatMap((group) => group.items);

export default function TechPreview() {
  return (
    <section className="py-16 border-t" aria-label="Technologies">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-6">
          Technologies
        </p>
      </motion.div>

      {/* Icon grid */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap gap-3"
      >
        <TooltipProvider delayDuration={0}>
          {allTech.map((tech) => (
            <Tooltip key={tech.name}>
              <TooltipTrigger asChild>
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-md border bg-accent/30 hover:bg-accent transition-colors duration-200 cursor-default"
                  aria-label={tech.name}
                >
                  {tech.name === "Vercel" ? (
                    <span
                      className="text-sm font-bold leading-none"
                      aria-hidden="true"
                    >
                      &#9650;
                    </span>
                  ) : (
                    <SvgIcon icon={tech.icon} className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent className="text-xs px-2 py-1">
                {tech.name}
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </motion.div>
    </section>
  );
}
