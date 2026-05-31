"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[65vh] items-center justify-center px-6 text-center overflow-hidden">
      {/* Background 404 */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="text-[200px] md:text-[300px] font-bold text-muted opacity-75 select-none">
          404
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Page Not Found
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        {/* Actions */}
        <div className="mt-8 flex items-center justify-center gap-4">
          {/* Go Back */}
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>

          {/* Home */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition"
          >
            <Home className="h-4 w-4" />
            Take Me Home
          </Link>
        </div>
      </div>
    </div>
  );
}
