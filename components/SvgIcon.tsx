// ─── SvgIcon ──────────────────────────────────────────────────────
// Turbopack + @svgr/webpack can return SVG modules as either:
//   - a direct React component (function/class)
//   - an object with a `.default` property
// This helper normalises both cases so icons render correctly.

import React from "react";

type SvgModule =
  | React.ComponentType<React.SVGProps<SVGSVGElement>>
  | { default: React.ComponentType<React.SVGProps<SVGSVGElement>> };

interface SvgIconProps extends React.SVGProps<SVGSVGElement> {
  icon: SvgModule;
}

export default function SvgIcon({ icon, ...props }: SvgIconProps) {
  // Unwrap module objects produced by Turbopack's SVGR loader
  const Icon =
    typeof icon === "function"
      ? icon
      : (icon as { default: React.ComponentType<React.SVGProps<SVGSVGElement>> })
          .default;

  if (!Icon || typeof Icon !== "function") return null;
  return <Icon {...props} />;
}
