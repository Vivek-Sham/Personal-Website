"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeSwitch() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div
      onClick={toggleTheme}
      className="relative flex items-center gap-2 cursor-pointer overflow-hidden group select-none"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={resolvedTheme}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="flex items-center gap-1"
        >
          {isDark ? (
            <Moon className="h-3.75 w-3.75" />
          ) : (
            <Sun className="h-3.75 w-3.75" />
          )}

          <span className="text-[12.5px] uppercase w-8.3 tracking-[0.15em]">
            {isDark ? "DARK" : "LIGHT"}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
