"use client";

import { Computer, Mail } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/vivek-sham", icon: Computer },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/vivek-sham",
    icon: Computer,
  },
  { label: "Twitter", href: "https://twitter.com/vivek_sham", icon: Computer },
  { label: "Email", href: "mailto:vivek@example.com", icon: Mail },
];

const mainLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t font-oswald">
      <div className=" flex flex-col py-6 mx-6 sm:mx-8 lg:mx-16">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 pb-2">
          <span className="font-semibold text-foreground">Vivek Sham</span>
          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ href, icon: Icon, label }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group relative inline-flex items-center justify-center h-9 w-9 rounded-lg transition-colors"
              >
                <span className="relative inline-block overflow-hidden h-5 w-4.5 ">
                  {/* Default */}
                  <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    <Icon className="h-5.25 w-4.5 text-muted-foreground" />
                  </span>

                  {/* Hover */}
                  <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 text-foreground">
                    <Icon className="h-5.25 w-4.5" />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Middle Section: Main Links with Navbar-like Hover */}
        <nav className="flex justify-center flex-wrap gap-6 py-4 border-t border-border">
          {mainLinks.map(({ href, label }, i) => (
            <Link
              key={i}
              href={href}
              className="group relative cursor-hide text-[12.5px] uppercase tracking-[0.15em]"
            >
              <span className="relative inline-block overflow-hidden h-4.5">
                {/* Default */}
                <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                  {label}
                </span>
                {/* Hover */}
                <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-out text-muted-foreground group-hover:translate-y-0">
                  {label.toUpperCase()}
                </span>
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 border-t pt-4 text-sm text-muted-foreground">
          <p className="text-center md:text-left">
            © {currentYear} Vivek Sham.
          </p>
          <p className="text-center md:text-right">All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
