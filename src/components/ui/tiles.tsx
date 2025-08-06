"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type TileSize = "sm" | "md" | "lg";

interface TilesProps {
  className?: string;
  tileClassName?: string;
  tileSize?: TileSize;
}

const tileSizeMap: Record<TileSize, number> = {
  sm: 24,
  md: 36,
  lg: 48,
};

export function Tiles({
  className,
  tileClassName,
  tileSize = "md",
}: TilesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState(0);
  const [cols, setCols] = useState(0);

  const tilePx = tileSizeMap[tileSize];

  useEffect(() => {
    const calculateGrid = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setCols(Math.ceil(width / tilePx));
        setRows(Math.ceil(height / tilePx));
      }
    };

    calculateGrid();
    window.addEventListener("resize", calculateGrid);
    return () => window.removeEventListener("resize", calculateGrid);
  }, [tilePx]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 z-0 grid pointer-events-none", className)}
      style={{
        gridTemplateRows: `repeat(${rows}, ${tilePx}px)`,
        gridTemplateColumns: `repeat(${cols}, ${tilePx}px)`,

        // 🔽 Fading mask outward on all sides (box fade)
        maskImage:
          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%)," +
          "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to top, transparent 0%, black 20%, black 80%, transparent 100%)," +
          "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "destination-in",
      }}
    >
      {Array.from({ length: rows * cols }, (_, i) => (
        <motion.div
          key={i}
          whileHover={{
            backgroundColor: `var(--tile)`,
            transition: { duration: 0 },
          }}
          className={cn("border-t border-l border-muted", tileClassName)}
        />
      ))}
    </div>
  );
}
