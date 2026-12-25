import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { docsPages } from "@/lib/docs";
import Toc, { TocItem } from "./toc";

/** Section heading with an anchor link, picked up by the page outline. */
export const H2 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2 id={id} className="group scroll-mt-24">
    <a href={`#${id}`} className="no-underline">
      {children}
      <span
        aria-hidden
        className="ml-2 text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100"
      >
        #
      </span>
    </a>
  </h2>
);

export const H3 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h3 id={id} className="scroll-mt-24">
    {children}
  </h3>
);

/** Highlighted note box. */
export const Callout = ({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) => (
  <div className="not-prose my-6 rounded-xl border border-blue-200 bg-blue-50/60 px-4 py-3 text-sm text-zinc-700 [&_code]:rounded [&_code]:bg-white [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-zinc-800">
    {title && <p className="mb-1 font-semibold text-zinc-900">{title}</p>}
    <div className="space-y-2 leading-relaxed">{children}</div>
  </div>
);

const Pager = ({ href }: { href: string }) => {
  const index = docsPages.findIndex((p) => p.href === href);
  if (index === -1) return null;
  const prev = docsPages[index - 1];
  const next = docsPages[index + 1];

  return (
    <nav
      aria-label="Previous and next page"
      className="mt-16 grid gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group rounded-xl border border-zinc-200 p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
        >
          <span className="flex items-center gap-1 text-xs text-zinc-500">
            <ChevronLeft className="size-3.5" /> Previous
          </span>
          <span className="mt-1 block font-medium text-zinc-900">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={next.href}
          className="group rounded-xl border border-zinc-200 p-4 text-right transition-colors hover:border-zinc-300 hover:bg-zinc-50"
        >
          <span className="flex items-center justify-end gap-1 text-xs text-zinc-500">
            Next <ChevronRight className="size-3.5" />
          </span>
          <span className="mt-1 block font-medium text-zinc-900">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
};

/** Standard docs page: header, content, outline on the right, prev/next. */
const DocPage = ({
  href,
  eyebrow,
  title,
  description,
  toc = [],
  actions,
  children,
}: {
  href: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  toc?: TocItem[];
  actions?: ReactNode;
  children: ReactNode;
}) => (
  <div className="flex gap-12">
    <article className="min-w-0 flex-1 py-10">
      <header className="mb-8">
        {eyebrow && (
          <p className="mb-2 text-sm font-medium text-blue-600">{eyebrow}</p>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-lg leading-relaxed text-zinc-600">
            {description}
          </p>
        )}
        {actions && <div className="mt-5 flex flex-wrap gap-2">{actions}</div>}
      </header>
      <div className="docs-prose">{children}</div>
      <Pager href={href} />
    </article>
    {toc.length > 0 && (
      <aside className="hidden w-52 shrink-0 xl:block">
        <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto py-10">
          <Toc items={toc} />
        </div>
      </aside>
    )}
  </div>
);

export default DocPage;
