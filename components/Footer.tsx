// ─── Footer ───────────────────────────────────────────────────────
// Minimal footer with copyright and social icon links.

import { SocialLinks } from "@/data/socials";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t mt-24">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6">
        {/* Copyright */}
        <p className="text-sm text-muted-foreground order-2 sm:order-1">
          &copy; {year} Vivek Sham
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-4 order-1 sm:order-2">
          {SocialLinks.map((link) => {
            const Icon = link.icon;
            const href =
              link.name === "Email"
                ? `mailto:${(link.url as string[]).join("")}`
                : Array.isArray(link.url)
                ? link.url.join("")
                : (link.url as string);

            return (
              <a
                key={link.id}
                href={href}
                target={link.name === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <span className="sr-only">{link.name}</span>
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
