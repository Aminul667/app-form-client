"use client";

import { FileText, Puzzle, Rocket, Search as SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { docsNav } from "@/lib/docs";
import { cn } from "@/lib/utils";

const noop = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

const groupIcon = { "Getting Started": Rocket, Components: Puzzle, Examples: FileText };

/** ⌘K / Ctrl+K search over every docs page. */
const Search = ({ className }: { className?: string }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const mac = useSyncExternalStore(noop, isMac, () => false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName));
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll while the dialog is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-white hover:text-zinc-700",
          className
        )}
      >
        <SearchIcon className="size-4" />
        <span className="flex-1 text-left">Search docs...</span>
        <kbd className="hidden rounded border border-zinc-200 bg-white px-1.5 font-mono text-[11px] text-zinc-500 sm:inline">
          {mac ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-100 flex items-start justify-center bg-zinc-950/40 px-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search docs"
            className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl"
          >
            <Command
              filter={(value, search, keywords) =>
                `${value} ${keywords?.join(" ")}`
                  .toLowerCase()
                  .includes(search.toLowerCase())
                  ? 1
                  : 0
              }
            >
              <CommandInput autoFocus placeholder="Search components, guides, examples..." />
              <CommandList className="max-h-[60vh]">
                <CommandEmpty>No results found.</CommandEmpty>
                {docsNav.map((group) => {
                  const Icon = groupIcon[group.title as keyof typeof groupIcon] ?? FileText;
                  return (
                    <CommandGroup key={group.title} heading={group.title}>
                      {group.items.map((item) => (
                        <CommandItem
                          key={item.href}
                          value={`${group.title} ${item.title}`}
                          keywords={[item.description ?? ""]}
                          onSelect={() => go(item.href)}
                          className="cursor-pointer gap-3 py-2"
                        >
                          <Icon className="size-4 text-zinc-400" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-900">{item.title}</p>
                            {item.description && (
                              <p className="truncate text-xs text-zinc-500">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  );
                })}
              </CommandList>
            </Command>
          </div>
        </div>
      )}
    </>
  );
};

export default Search;
