"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface MaskTextProps {
  text: string;
  backgroundText?: string;
  hoverSize?: number; // radius in px for the reveal circle
  minSize?: number; // smallest non-zero mask size to avoid browser artifacts
}

export default function MaskText({
  text,
  backgroundText,
  hoverSize = 300,
  minSize = 4,
}: MaskTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // motion values: x,y (px relative to container), size (px) and opacity
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const ms = useMotionValue(minSize); // start small
  const mop = useMotionValue(0); // opacity of the masked layer

  // CSS-ready strings
  const mxPx = useTransform(mx, (v) => `${v}px`);
  const myPx = useTransform(my, (v) => `${v}px`);
  const msPx = useTransform(ms, (v) => `${v}px`);

  // update mouse pos relative to container
  const onMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  // enter -> snap pos, fade in + grow mask
  const onEnter = (e: React.MouseEvent) => {
    onMouseMove(e);
    // fade in quickly
    animate(mop, 1, { duration: 0.12 });
    // grow mask with spring
    animate(ms, hoverSize, { type: "spring", stiffness: 340, damping: 30 });
  };

  // leave -> fade out then shrink to small size (minSize) to avoid artifacts
  const onLeave = () => {
    // fade out first so user doesn't see full reveal
    animate(mop, 0, { duration: 0.12 }).then(() =>
      // shrink mask to tiny size off-screen (still inside container)
      animate(ms, minSize, { type: "spring", stiffness: 300, damping: 28 })
    );
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={onMouseMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative inline-block"
      style={{ WebkitFontSmoothing: "antialiased" }}
    >
      {/* Foreground masked text (only visible inside the circle) */}
      <motion.div
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        style={
          {
            // bind motion values to CSS variables and use them in the mask
            ["--mx" as any]: mxPx,
            ["--my" as any]: myPx,
            ["--ms" as any]: msPx,
            // radial mask: black (visible) to transparent (hidden). Use both mask and -webkit-mask for browsers.
            WebkitMaskImage:
              "radial-gradient(circle var(--ms) at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
            maskImage:
              "radial-gradient(circle var(--ms) at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            // tie opacity to motion value via style prop (motion values work here)
            opacity: mop,
            // performance hint
            willChange: "mask-image, opacity",
            transform: "translateZ(0)",
          } as any
        }
      >
        <p
          className="m-0 select-none text-4xl md:text-5xl font-bold text-center max-w-4xl"
          style={{ color: "var(--primary)" }}
        >
          {text}
        </p>
      </motion.div>

      {/* Background (muted) text always visible */}
      <p
        className="m-0 select-none text-4xl md:text-5xl font-bold text-center max-w-4xl"
        style={{ color: "var(--muted)" }}
      >
        {text}
      </p>

      {/* Optional paragraph under the title */}
      {backgroundText && (
        <div
          className="mt-6 text-center max-w-2xl"
          style={{ color: "var(--muted-foreground)" }}
        >
          <p>{backgroundText}</p>
        </div>
      )}
    </div>
  );
}
