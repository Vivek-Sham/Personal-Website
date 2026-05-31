"use client";

// ─── CtaLinks ─────────────────────────────────────────────────────
// Bottom-of-page section with quick-access cards linking to
// Projects, About, and GitHub.

import { motion } from "framer-motion";
import Link from "next/link";

const quickLinks = [
  {
    label: "Projects",
    description: "See what I have built.",
    href: "/projects",
    external: false,
  },
  {
    label: "About",
    description: "My background, skills, and timeline.",
    href: "/about",
    external: false,
  },
  {
    label: "GitHub",
    description: "Browse my open source code.",
    href: "https://github.com/Vivek-Sham",
    external: true,
  },
] as const;

export default function CtaLinks() {
  return (
    <section className="py-16 border-t" aria-label="Quick links">
      {/* Heading */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-6"
      >
        Explore
      </motion.p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickLinks.map(({ label, description, href, external }, i) => {
          const baseClasses =
            "group flex flex-col gap-2 rounded-md border p-5 bg-card hover:bg-accent/40 transition-colors duration-200";

          const inner = (
            <>
              <span className="font-medium text-sm flex items-center gap-1">
                {label}
                {external && (
                  <span className="text-muted-foreground text-xs" aria-hidden>
                    &nbsp;&uarr;
                  </span>
                )}
              </span>
              <span className="text-sm text-muted-foreground leading-relaxed">
                {description}
              </span>
            </>
          );

          return (
            <motion.div
              key={href}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
            >
              {external ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={baseClasses}
                >
                  {inner}
                </a>
              ) : (
                <Link href={href} className={baseClasses}>
                  {inner}
                </Link>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
