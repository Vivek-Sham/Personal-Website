"use client";

// ─── CareerTimeline ───────────────────────────────────────────────
// Vertical timeline showing Work Experience + Education side by side
// on desktop, stacked on mobile. Scroll-triggered reveal via Framer.

import { motion } from "framer-motion";
import { experienceItems, educationItems } from "@/data/career";

/* Stagger children into view */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function CareerTimeline() {
  return (
    <section aria-label="Career timeline">
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-8"
      >
        Timeline
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* ── Experience ──────────────────────────────────────────── */}
        <div>
          <h2 className="text-sm font-medium mb-6">Experience</h2>
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="relative border-l border-border pl-6 space-y-8"
          >
            {experienceItems.map((job, i) => (
              <motion.li key={i} variants={itemVariants} className="relative">
                {/* Timeline dot */}
                <span
                  className="absolute -left-[calc(1.5rem+0.5px)] top-[5px] h-2.5 w-2.5 rounded-full border-2 border-foreground bg-background"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-1">
                  {/* Title + type */}
                  <span className="font-medium text-sm">{job.title}</span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {job.type}
                  </span>

                  {/* Company + location */}
                  <span className="text-sm text-muted-foreground">
                    {job.company} &mdash; {job.location}
                  </span>

                  {/* Duration */}
                  <span className="text-xs font-mono text-muted-foreground">
                    {job.duration}
                  </span>

                  {/* Description bullets */}
                  {job.description.length > 0 && (
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      {job.description.map((point, j) => (
                        <li key={j}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── Education ───────────────────────────────────────────── */}
        <div>
          <h2 className="text-sm font-medium mb-6">Education</h2>
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="relative border-l border-border pl-6 space-y-8"
          >
            {educationItems.map((edu, i) => (
              <motion.li key={i} variants={itemVariants} className="relative">
                {/* Timeline dot */}
                <span
                  className="absolute -left-[calc(1.5rem+0.5px)] top-[5px] h-2.5 w-2.5 rounded-full border-2 border-foreground bg-background"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-1">
                  <span className="font-medium text-sm">{edu.degree}</span>
                  <span className="text-sm text-muted-foreground">
                    {edu.institution}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {edu.location}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {edu.duration}
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
