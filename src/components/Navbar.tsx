"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitch from "@/components/theme/ThemeSwitch";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

function Navbar() {
  const pathname = usePathname();
  const visibleLinks = links.filter((link) => link.href !== pathname);

  return (
    <nav className="border-b text-lg font-oswald">
      <div className="flex items-center justify-between py-4 mx-6 sm:mx-8 lg:mx-16">
        <p>Vivek Sham</p>

        <ul className="flex flex-row items-end gap-3">
          {visibleLinks.map(({ href, label }) => (
            <li key={href} className="h-5 flex flex-center">
              <Link
                href={href}
                className="group relative cursor-hide transition-colors text-[12.5px] uppercase tracking-[0.15em]"
              >
                <span className="relative inline-block overflow-hidden h-4.5">
                  {/* Default */}
                  <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    {label}
                  </span>

                  {/* Hover */}
                  <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 text-muted-foreground">
                    {label.toUpperCase()}
                  </span>
                </span>
              </Link>
            </li>
          ))}
          <li>
            <ThemeSwitch />
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
