"use client";

// ─── Toolkit ──────────────────────────────────────────────────────
// Full technology toolkit grouped by category.
// Tabbed view on all screen sizes with icon grid + tooltip.

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { technologies } from "@/data/technologies";
import { cn } from "@/lib/utils";
import SvgIcon from "@/components/SvgIcon";

export default function Toolkit() {
  const [activeTab, setActiveTab] = useState(0);
  const activeGroup = technologies[activeTab];

  return (
    <section aria-label="Technology toolkit" className="pb-8">
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-8"
      >
        Toolkit
      </motion.p>

      {/* Category tabs */}
      <div
        className="flex flex-wrap gap-2 mb-8 border-b pb-4"
        role="tablist"
        aria-label="Technology categories"
      >
        {technologies.map((group, i) => {
          const Icon = group.icon;
          return (
            <button
              key={group.category}
              role="tab"
              aria-selected={activeTab === i}
              aria-controls={`panel-${i}`}
              id={`tab-${i}`}
              onClick={() => setActiveTab(i)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-mono transition-colors duration-150",
                activeTab === i
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              {group.category}
            </button>
          );
        })}
      </div>

      {/* Icon grid */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="flex flex-wrap gap-3"
      >
        <TooltipProvider delayDuration={0}>
          {activeGroup.items.map((tech) => (
            <Tooltip key={tech.name}>
              <TooltipTrigger asChild>
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-md border bg-accent/30 hover:bg-accent transition-colors duration-200 cursor-default"
                  aria-label={tech.name}
                >
                  {tech.name === "Vercel" ? (
                    <span
                      className="text-base font-bold leading-none"
                      aria-hidden="true"
                    >
                      &#9650;
                    </span>
                  ) : (
                    <SvgIcon icon={tech.icon} className="h-6 w-6" aria-hidden="true" />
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
