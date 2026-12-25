import Link from "next/link";
import Logo from "@/components/docs/logo";
import { GITHUB_URL, NPM_URL } from "@/lib/docs";

const columns = [
  {
    title: "Docs",
    links: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "CLI", href: "/docs/cli" },
      { title: "AppForm", href: "/docs/app-form" },
    ],
  },
  {
    title: "Explore",
    links: [
      { title: "Components", href: "/docs/components/input-field" },
      { title: "Examples", href: "/docs/examples/input-field" },
      { title: "Date Picker", href: "/docs/components/date-picker" },
    ],
  },
  {
    title: "Project",
    links: [
      { title: "GitHub", href: GITHUB_URL },
      { title: "npm", href: NPM_URL },
      { title: "Releases", href: `${GITHUB_URL}/releases` },
    ],
  },
];

const Footer = () => (
  <footer className="border-t border-zinc-200 bg-zinc-50/60">
    <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_repeat(3,1fr)]">
      <div className="max-w-xs">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <span className="font-semibold tracking-tight text-zinc-950">app-form</span>
        </Link>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
          Type-safe form fields for React Hook Form, Zod and shadcn/ui, copied
          into your project by a CLI.
        </p>
      </div>
      {columns.map((col) => (
        <div key={col.title}>
          <p className="text-sm font-semibold text-zinc-900">{col.title}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {col.links.map((l) => {
              const external = l.href.startsWith("http");
              return (
                <li key={l.title}>
                  <Link
                    href={l.href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {l.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-zinc-200">
      <p className="mx-auto max-w-screen-2xl px-4 py-5 text-xs text-zinc-500 sm:px-6">
        ISC License · Built by Md Aminul Islam (Rahat)
      </p>
    </div>
  </footer>
);

export default Footer;
