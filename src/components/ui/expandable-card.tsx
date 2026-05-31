"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ExpandableCardProps {
  title: string;
  src: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
  classNameExpanded?: string;
  [key: string]: any;
}

export function ExpandableCard({
  title,
  src,
  description,
  children,
  className,
  classNameExpanded,
  ...props
}: ExpandableCardProps) {
  const [active, setActive] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const id = React.useId();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(false);
    };
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setActive(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* Dimmed backdrop */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/60 dark:bg-background-dark/60 backdrop-blur-md h-full w-full z-10"
          />
        )}
      </AnimatePresence>

      {/* Expanded card view */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 grid place-items-center z-[100] sm:mt-10">
            <motion.div
              layoutId={`card-${title}-${id}`}
              ref={cardRef}
              className={cn(
                "w-full max-w-[850px] h-full flex flex-col overflow-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]",
                "rounded-t-xl",
                "bg-background text-foreground dark:bg-background-dark dark:text-foreground-dark",
                "border border-border-light dark:border-border-dark shadow-lg dark:shadow-none",
                classNameExpanded
              )}
              {...props}
            >
              {/* Image */}
              <motion.div layoutId={`image-${title}-${id}`}>
                <div className="relative before:absolute before:inset-x-0 before:bottom-[-1px] before:h-[70px] before:z-50 before:bg-gradient-to-t before:from-background dark:before:from-background-dark">
                  <img
                    src={src}
                    alt={title}
                    className="w-full h-80 object-cover object-center"
                  />
                </div>
              </motion.div>

              {/* Content with bottom gradient */}
              <div className="relative flex flex-col flex-1 before:fixed before:inset-x-0 before:bottom-0 before:h-[70px] before:z-50 before:bg-gradient-to-t before:from-background dark:before:from-background-dark">
                <div className="flex justify-between items-start p-8">
                  <div>
                    <motion.p
                      layoutId={`description-${description}-${id}`}
                      className="text-muted-foreground dark:text-muted-foreground-dark text-lg"
                    >
                      {description}
                    </motion.p>
                    <motion.h3
                      layoutId={`title-${title}-${id}`}
                      className="font-semibold text-foreground dark:text-foreground-dark text-4xl sm:text-4xl mt-0.5"
                    >
                      {title}
                    </motion.h3>
                  </div>
                  <motion.button
                    aria-label="Close card"
                    layoutId={`button-${title}-${id}`}
                    onClick={() => setActive(false)}
                    className="h-10 w-10 flex items-center justify-center rounded-full
                      bg-background dark:bg-background-dark
                      border border-border-light dark:border-border-dark
                      text-foreground/70 dark:text-foreground-dark/70
                      hover:text-foreground dark:hover:text-foreground-dark
                      hover:border-accent dark:hover:border-accent
                      transition-colors duration-300 focus:outline-none"
                  >
                    <motion.div
                      animate={{ rotate: active ? 45 : 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                      </svg>
                    </motion.div>
                  </motion.button>
                </div>

                <div className="relative px-6 sm:px-8 pb-10 overflow-auto">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-muted-foreground dark:text-muted-foreground-dark text-base flex flex-col gap-4"
                  >
                    {children}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Collapsed card */}
      <motion.div
        role="dialog"
        aria-labelledby={`card-title-${id}`}
        aria-modal="true"
        layoutId={`card-${title}-${id}`}
        onClick={() => setActive(true)}
        className={cn(
          "p-3 flex flex-col gap-4 rounded-xl cursor-pointer",
          "bg-background dark:bg-background-dark",
          "border border-border-light dark:border-border-dark",
          "shadow-sm dark:shadow-none",
          className
        )}
      >
        <motion.div layoutId={`image-${title}-${id}`}>
          <img
            src={src}
            alt={title}
            className="w-64 h-56 rounded-lg object-cover object-center"
          />
        </motion.div>

        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <motion.p
              layoutId={`description-${description}-${id}`}
              className="text-muted-foreground dark:text-muted-foreground-dark text-sm font-medium"
            >
              {description}
            </motion.p>
            <motion.h3
              layoutId={`title-${title}-${id}`}
              className="text-foreground dark:text-foreground-dark font-semibold"
            >
              {title}
            </motion.h3>
          </div>
          <motion.button
            aria-label="Open card"
            layoutId={`button-${title}-${id}`}
            className="h-8 w-8 flex items-center justify-center rounded-full
              bg-background dark:bg-background-dark
              border border-border-light dark:border-border-dark
              text-foreground/70 dark:text-foreground-dark/70
              hover:text-foreground dark:hover:text-foreground-dark
              hover:border-accent dark:hover:border-accent
              transition-colors duration-300 focus:outline-none"
          >
            <motion.div
              animate={{ rotate: active ? 45 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </motion.div>
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
