import CopyButton from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

/** One-line terminal command with a copy button. */
const CommandPill = ({ command, className }: { command: string; className?: string }) => (
  <div
    className={cn(
      "inline-flex h-11 items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950 pl-4 pr-1.5 font-mono text-sm text-zinc-100 shadow-lg shadow-zinc-950/10",
      className
    )}
  >
    <span className="select-none text-zinc-500">$</span>
    {/* Long commands scroll rather than being cut off */}
    <span className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">{command}</span>
    <CopyButton value={command} label="Copy command" className="ml-1" />
  </div>
);

export default CommandPill;
