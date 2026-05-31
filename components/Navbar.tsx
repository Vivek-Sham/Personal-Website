"use client";

// ─── Navbar ───────────────────────────────────────────────────────
// Sticky navbar with active-route highlighting and theme switcher.
// Mobile: collapses nav links behind a sheet / drawer.

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitch from "@/components/theme/ThemeSwitch";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
] as const;

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link
          href="/"
          className="font-mono text-sm font-medium tracking-tight hover:opacity-70 transition-opacity"
        >
          vivek sham
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden sm:flex items-center gap-8" role="list">
          {navLinks.map(({ label, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "text-sm transition-colors duration-200",
                    isActive
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right side — theme toggle + mobile menu */}
        <div className="flex items-center gap-3">
          <ThemeSwitch />

          {/* Mobile hamburger — simple toggle, no extra deps */}
          <MobileMenu pathname={pathname} />
        </div>
      </nav>
    </header>
  );
}

/* ─── Mobile Menu ─────────────────────────────────────────────── */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sm:hidden">
      {/* Hamburger button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="flex flex-col gap-[5px] p-1"
      >
        <span
          className={cn(
            "block h-[1.5px] w-5 bg-foreground transition-transform duration-300 origin-center",
            open && "translate-y-[6.5px] rotate-45"
          )}
        />
        <span
          className={cn(
            "block h-[1.5px] w-5 bg-foreground transition-opacity duration-300",
            open && "opacity-0"
          )}
        />
        <span
          className={cn(
            "block h-[1.5px] w-5 bg-foreground transition-transform duration-300 origin-center",
            open && "-translate-y-[6.5px] -rotate-45"
          )}
        />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 right-0 top-full border-b bg-background/95 backdrop-blur-md px-6 py-4"
          >
            <ul className="flex flex-col gap-4" role="list">
              {navLinks.map(({ label, href }) => {
                const isActive =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "text-base transition-colors duration-200",
                        isActive
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
