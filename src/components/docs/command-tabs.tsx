"use client";

import { useSyncExternalStore } from "react";
import CopyButton from "./copy-button";
import { cn } from "@/lib/utils";

const managers = ["npm", "pnpm", "yarn", "bun"] as const;
type Manager = (typeof managers)[number];

/* The chosen package manager is shared by every block on the site and
   remembered between visits. */
const KEY = "app-form:pm";
const EVENT = "app-form:pm-change";

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};
const read = (): Manager => {
  const saved = localStorage.getItem(KEY);
  return managers.includes(saved as Manager) ? (saved as Manager) : "npm";
};
const choose = (pm: Manager) => {
  localStorage.setItem(KEY, pm);
  window.dispatchEvent(new Event(EVENT));
};

/** `npx x` / `npm install x` written for each package manager */
const toManager = (command: string, pm: Manager) => {
  if (command.startsWith("npx ")) {
    const rest = command.slice(4);
    return { npm: command, pnpm: `pnpm dlx ${rest}`, yarn: `yarn dlx ${rest}`, bun: `bunx --bun ${rest}` }[pm];
  }
  if (command.startsWith("npm install ")) {
    const rest = command.slice(12);
    return { npm: command, pnpm: `pnpm add ${rest}`, yarn: `yarn add ${rest}`, bun: `bun add ${rest}` }[pm];
  }
  return command;
};

/**
 * A terminal command with npm / pnpm / yarn / bun tabs. Pass the npm form
 * (`npx ...` or `npm install ...`).
 */
const CommandTabs = ({
  command,
  className,
}: {
  command: string;
  className?: string;
}) => {
  const pm = useSyncExternalStore(subscribe, read, () => "npm" as Manager);
  const text = toManager(command, pm);

  return (
    <div
      className={cn(
        "not-prose my-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950",
        className
      )}
    >
      <div className="flex h-10 items-center justify-between border-b border-zinc-800 pl-2 pr-1.5">
        <div role="tablist" aria-label="Package manager" className="flex gap-1">
          {managers.map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={pm === m}
              onClick={() => choose(m)}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
                pm === m
                  ? "bg-zinc-800 text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-200"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <CopyButton value={text} label="Copy command" />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-6 text-zinc-100">
        <span className="select-none text-zinc-500">$ </span>
        {text}
      </pre>
    </div>
  );
};

export default CommandTabs;
