"use client";

// ─── AboutBio ─────────────────────────────────────────────────────
// Typographic bio section: name, bio paragraphs, location, languages,
// and social / resume links.

import { motion } from "framer-motion";
import { aboutMe } from "@/data/about";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" },
});

export default function AboutBio() {
  return (
    <section aria-label="About me">
      {/* Section label */}
      <motion.p
        {...fadeUp(0)}
        className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-8"
      >
        About
      </motion.p>

      {/* Bio paragraphs */}
      <div className="space-y-4 max-w-2xl">
        {aboutMe.bio.map((paragraph, i) => (
          <motion.p
            key={i}
            {...fadeUp(0.05 + i * 0.08)}
            className="text-base text-muted-foreground leading-relaxed"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      {/* Details row */}
      <motion.div
        {...fadeUp(0.25)}
        className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm border-t pt-8"
      >
        {/* Location */}
        <div>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Location
          </span>
          <p className="mt-1">{aboutMe.location}</p>
        </div>

        {/* Languages */}
        <div>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Languages
          </span>
          <p className="mt-1">{aboutMe.languages.join(", ")}</p>
        </div>

        {/* Socials */}
        <div>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Links
          </span>
          <div className="mt-1 flex flex-wrap gap-3">
            {aboutMe.socials.map((social) => {
              const href =
                social.name === "Email"
                  ? `mailto:${(social.url as string[]).join("")}`
                  : Array.isArray(social.url)
                  ? social.url.join("")
                  : (social.url as string);

              return (
                <a
                  key={social.id}
                  href={href}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {social.name}
                </a>
              );
            })}
          </div>
        </div>

        {/* Resume */}
        <div>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Resume
          </span>
          <div className="mt-1">
            <a
              href={aboutMe.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              Download PDF &uarr;
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
