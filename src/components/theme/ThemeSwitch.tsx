"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

// Icons
import { Sun } from "@/assets/icons/Sun";
import { Moon } from "@/assets/icons/Moon";
import { System } from "@/assets/icons/System";

// Framer Motion
import { motion, AnimatePresence } from "framer-motion";
import { cubicBezier } from "framer-motion";
const ease = cubicBezier(0.76, 0, 0.24, 1);

// Cursor context
import { useCursor } from "@/components/mouse/CursorContext";

export default function ThemeSwitch() {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const { setVariant } = useCursor();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const icons = {
    light: <Sun className="h-[1.2rem] w-[1.2rem]" />,
    dark: <Moon className="h-[1.2rem] w-[1.2rem]" />,
    system: <System className="h-[1.2rem] w-[1.2rem]" />,
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.8, ease },
    },
    open: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, y: 15, transition: { duration: 0.5, ease } },
    open: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
  };

  const themes = [
    { name: "light", icon: <Sun className="mr-2" />, label: "Light" },
    { name: "dark", icon: <Moon className="mr-2" />, label: "Dark" },
    { name: "system", icon: <System className="mr-2" />, label: "System" },
  ];

  const handleThemeChange = (themeName: string) => {
    setTheme(themeName);
    setMenuOpen(false);
    setVariant("default"); // restore cursor when menu fully closes06
  };

  return (
    <DropdownMenu
      open={menuOpen}
      onOpenChange={(open) => {
        setMenuOpen(open);
        if (open) {
          setVariant("hide"); // keep cursor hidden while dropdown is open
        } else {
          setVariant("default"); // estore cursor when dropdown fully closes
        }
      }}
    >
      {/* Trigger button */}
      <DropdownMenuTrigger asChild>
        <div
          onMouseEnter={() => setVariant("hide")}
          onMouseLeave={() => {
            if (!menuOpen) setVariant("default"); // only restore if menu is closed
          }}
        >
          <Button variant="outline" size="icon" className="focus:outline-none">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={resolvedTheme}
                initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {icons[resolvedTheme as keyof typeof icons]}
              </motion.span>
            </AnimatePresence>
            <span className="sr-only">Switch Theme</span>
          </Button>
        </div>
      </DropdownMenuTrigger>

      {/* Dropdown menu */}
      <DropdownMenuContent align="end" asChild className="overflow-hidden">
        <motion.div
          initial="closed"
          animate={menuOpen ? "open" : "closed"}
          exit="closed"
          variants={menuVariants}
          style={{ transformOrigin: "top right" }}
          className="flex flex-col"
        >
          {themes.map((theme, i) => (
            <motion.div key={theme.name} variants={itemVariants} custom={i}>
              <DropdownMenuItem onClick={() => handleThemeChange(theme.name)}>
                {theme.icon} {theme.label}
              </DropdownMenuItem>
            </motion.div>
          ))}
        </motion.div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
