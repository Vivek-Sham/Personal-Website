"use client";

// ─── Competencies ─────────────────────────────────────────────────
// 2×2 grid of core competency cards with scroll-triggered reveal.

import { motion } from "framer-motion";
import { aboutMe } from "@/data/about";

export default function Competencies() {
  return (
    <section aria-label="Core competencies">
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-8"
      >
        Core Competencies
      </motion.p>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {aboutMe.competencies.map(({ title, description }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
            className="rounded-md border p-5 bg-card space-y-2"
          >
            <h3 className="text-sm font-medium">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
