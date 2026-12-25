import { cn } from "@/lib/utils";

/** app-form mark: a form card with two fields and a check. */
const Logo = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "inline-flex size-7 items-center justify-center rounded-lg bg-zinc-950 text-white shadow-sm",
      className
    )}
  >
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-4">
      <rect x="4" y="5" width="16" height="4" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="12" width="9" height="4" rx="1.5" stroke="currentColor" strokeWidth="2" />
      <path d="m15.5 15.5 1.8 1.8 3.2-3.6" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export default Logo;
