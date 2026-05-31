"use client";

import { createContext, useContext, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { usePathname } from "next/navigation";
import useMousePosition from "@/components/mouse/MouseHook";

type CursorVariant = "default" | "grow" | "hide";

interface CursorContextType {
  setVariant: (variant: CursorVariant) => void;
  cursorX: typeof useMotionValue;
  cursorY: typeof useMotionValue;
  cursorSize: typeof useMotionValue;
}

const CursorContext = createContext<CursorContextType>({
  setVariant: () => {},
  cursorX: { get: () => 0, set: () => {} } as any,
  cursorY: { get: () => 0, set: () => {} } as any,
  cursorSize: { get: () => 24, set: () => {} } as any,
});
export const CursorProvider = ({ children }: { children: React.ReactNode }) => {
  const { x: mouseX, y: mouseY } = useMousePosition();
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [isVisible, setIsVisible] = useState(true);
  const pathname = usePathname();

  // Motion values
  const cursorX = useMotionValue(mouseX);
  const cursorY = useMotionValue(mouseY);
  const cursorSize = useMotionValue(24); // initial size

  const springConfigPos = { damping: 25, stiffness: 300, mass: 0.6 };
  const springConfigSize = { damping: 20, stiffness: 150, mass: 0.6 }; // slower for grow/shrink

  const smoothX = useSpring(cursorX, springConfigPos);
  const smoothY = useSpring(cursorY, springConfigPos);
  const smoothSize = useSpring(cursorSize, springConfigSize);

  // Update cursor position
  useEffect(() => {
    cursorX.set(mouseX - cursorSize.get() / 2); // subtract half size to center
    cursorY.set(mouseY - cursorSize.get() / 2);
  }, [mouseX, mouseY, cursorX, cursorY, cursorSize]);

  // Update cursor size on variant change
  useEffect(() => {
    const newSize = variant === "grow" ? 70 : 24;
    cursorSize.set(newSize);
  }, [variant, cursorSize]);

  // Track hover events
  useEffect(() => {
    const handleEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      if (target.classList.contains("cursor-hide")) setVariant("hide");
      else if (target.classList.contains("cursor-grow")) setVariant("grow");
    };
    const handleLeave = () => setVariant("default");

    const elements = document.querySelectorAll<HTMLElement>(
      ".cursor-hide, .cursor-grow"
    );
    elements.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, [pathname]);

  // Fade cursor when leaving viewport
  useEffect(() => {
    const handleLeaveViewport = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      if (
        clientX <= 0 ||
        clientY <= 0 ||
        clientX >= window.innerWidth ||
        clientY >= window.innerHeight
      ) {
        setIsVisible(false);
      }
    };
    const handleEnterViewport = () => setIsVisible(true);

    document.addEventListener("mouseleave", handleLeaveViewport);
    document.addEventListener("mouseenter", handleEnterViewport);

    return () => {
      document.removeEventListener("mouseleave", handleLeaveViewport);
      document.removeEventListener("mouseenter", handleEnterViewport);
    };
  }, []);

  return (
    <CursorContext.Provider
      value={{
        setVariant,
        cursorX: smoothX,
        cursorY: smoothY,
        cursorSize: smoothSize,
      }}
    >
      {children}

      <AnimatePresence>
        {variant !== "hide" && isVisible && (
          <motion.div
            className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border"
            style={{
              width: smoothSize,
              height: smoothSize,
              translateX: smoothX,
              translateY: smoothY,
              borderWidth: 2,
              borderColor: "var(--foreground)",
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
              mass: 0.6,
            }}
          />
        )}
      </AnimatePresence>
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);
