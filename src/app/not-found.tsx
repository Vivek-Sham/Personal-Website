"use client";

import Link from "next/link";
import { Tiles } from "@/components/ui/tiles";

export default function NotFound() {
  return (
    <main>
      {/* Tiled Background */}
      <Tiles tileSize="md" />

      {/* Error Message */}
      <div className="z-10 font-mono flex w-full h-full max-w-screen-md  flex-col items-center justify-center gap-8 sm:gap-6">
        <div className="flex items-center justify-center gap-4 sm:text-[2rem]">
          <h1 className="py-1 pr-3 border-r-2 border-foreground">404</h1>
          <h1 className="leading-[49px]">This page could not be found.</h1>
        </div>
        <Link
          href="/"
          className="py-2 px-4  rounded-md border border-[hsl(var(--muted))] transition hover:bg-accent hover:text-accent-foreground"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
