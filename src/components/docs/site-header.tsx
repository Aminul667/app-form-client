"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GITHUB_URL } from "@/lib/docs";
import { cn } from "@/lib/utils";
import DocsNav from "./docs-nav";
import Logo from "./logo";
import Search from "./search";

export const GitHubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className={className}
  >
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

const links = [
  {
    title: "Docs",
    href: "/docs",
    match: (p: string) =>
      p === "/docs" ||
      ["/docs/installation", "/docs/cli", "/docs/app-form"].includes(p),
  },
  {
    title: "Components",
    href: "/docs/components/input-field",
    match: (p: string) => p.startsWith("/docs/components"),
  },
  {
    title: "Examples",
    href: "/docs/examples/input-field",
    match: (p: string) => p.startsWith("/docs/examples"),
  },
];

const SiteHeader = ({ version }: { version?: string }) => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-lg supports-[backdrop-filter]:bg-white/70">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-6 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="-ml-1 inline-flex size-9 items-center justify-center rounded-md text-zinc-700 hover:bg-zinc-100 lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>

          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="app-form home"
          >
            <Logo />
            <span className="font-semibold tracking-tight text-zinc-950">
              app-form
            </span>
          </Link>

          <nav
            aria-label="Main"
            className="hidden items-center gap-1 text-sm lg:flex"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-1.5 transition-colors",
                  l.match(pathname)
                    ? "font-medium text-zinc-950"
                    : "text-zinc-600 hover:text-zinc-950",
                )}
              >
                {l.title}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Search className="w-9 justify-center px-0 sm:w-56 sm:justify-start sm:px-3 [&>span]:hidden sm:[&>span]:inline" />
            {version && (
              <a
                href="https://www.npmjs.com/package/app-form"
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-md border border-zinc-200 px-2 py-1 font-mono text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 md:inline"
                title="Latest version on npm"
              >
                v{version}
              </a>
            )}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="inline-flex size-9 items-center justify-center rounded-md text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              <GitHubIcon className="size-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile menu. Outside <header>: its backdrop-filter would make it the
          containing block for this fixed panel. */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto border-t border-zinc-200 bg-white px-4 py-6 lg:hidden">
          <nav aria-label="Main" className="mb-7 grid gap-0.5">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-2 py-1.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Home
            </Link>
          </nav>
          <DocsNav onNavigate={() => setMenuOpen(false)} />
        </div>
      )}
    </>
  );
};

export default SiteHeader;
