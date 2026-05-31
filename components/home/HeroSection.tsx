"use client";

// ─── HeroSection ─────────────────────────────────────────────────
// Full-viewport-height intro with staggered fade-in animations.
// Name is displayed in a large mono font; tagline + status below.

import { motion } from "framer-motion";
import Link from "next/link";
import { ResumeLink } from "@/data/socials";

/* Shared motion preset — fade up */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" },
});

export default function HeroSection() {
  return (
    <section
      className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-24"
      aria-label="Introduction"
    >
      {/* Availability badge */}
      <motion.div {...fadeUp(0)} className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground font-mono">
          <span
            className="h-2 w-2 rounded-full bg-green-500"
            aria-hidden="true"
          />
          Open to opportunities
        </span>
      </motion.div>

      {/* Name */}
      <motion.h1
        {...fadeUp(0.1)}
        className="font-mono text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl text-balance"
      >
        Vivek Sham
      </motion.h1>

      {/* Role */}
      <motion.p
        {...fadeUp(0.2)}
        className="mt-4 text-xl text-muted-foreground sm:text-2xl text-balance"
      >
        Software Developer &mdash; Full-Stack &amp; AI
      </motion.p>

      {/* Short bio */}
      <motion.p
        {...fadeUp(0.3)}
        className="mt-6 max-w-xl text-base text-muted-foreground leading-relaxed"
      >
        Based in Mauritius. I build performant web applications and explore
        machine learning. BSc Applied Computing graduate with hands-on
        experience in cybersecurity consultancy at EY.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        {...fadeUp(0.4)}
        className="mt-10 flex flex-wrap gap-3"
      >
        <Link
          href="/projects"
          className="rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-80"
        >
          View Projects
        </Link>
        <Link
          href="/about"
          className="rounded-md border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          About Me
        </Link>
        <a
          href={ResumeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-accent"
        >
          Resume &uarr;
        </a>
      </motion.div>
    </section>
  );
}
