// ─── About Me Data ────────────────────────────────────────────────
// Edit the fields below to update your personal info across the site.

import { SocialLinks, ResumeLink } from "@/data/socials";

export const aboutMe = {
  // Short bio paragraphs shown on the About page
  bio: [
    "I'm a software developer based in Mauritius with a BSc (Hons) in Applied Computing from the University of Mauritius. My journey started by tinkering with code, and has grown into a genuine passion for building clean, performant web applications and exploring AI technologies.",
    "My focus spans full-stack web development, machine learning, and NLP — I enjoy turning complex ideas into intuitive, well-crafted digital experiences.",
  ],

  // Personal details
  location: "Mauritius",
  languages: ["English", "French"],

  // Core competencies shown as a highlight grid
  competencies: [
    {
      title: "Full-Stack Development",
      description:
        "Building end-to-end applications with React, Next.js, and backend APIs.",
    },
    {
      title: "AI & Machine Learning",
      description:
        "Training and deploying models with PyTorch, TensorFlow, and Hugging Face.",
    },
    {
      title: "UI Engineering",
      description:
        "Crafting accessible, responsive interfaces with Tailwind CSS and Framer Motion.",
    },
    {
      title: "Cybersecurity",
      description:
        "Applied vulnerability assessment and risk management from hands-on industry experience.",
    },
  ],

  // Social links and resume are pulled from socials.js
  socials: SocialLinks,
  resumeLink: ResumeLink,
};
