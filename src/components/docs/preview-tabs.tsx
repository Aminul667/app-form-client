"use client";

import { Code2, Eye } from "lucide-react";
import { ReactNode, useId, useState } from "react";
import { cn } from "@/lib/utils";

/** Live preview with a Code tab, like the shadcn/ui docs. */
const PreviewTabs = ({
  preview,
  code,
  className,
  canvasClass,
}: {
  preview: ReactNode;
  code: ReactNode;
  className?: string;
  canvasClass?: string;
}) => {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const id = useId();

  const tabs = [
    { key: "preview", label: "Preview", icon: Eye },
    { key: "code", label: "Code", icon: Code2 },
  ] as const;

  return (
    <div className={cn("not-prose my-6", className)}>
      <div role="tablist" className="mb-3 flex gap-1 border-b border-zinc-200">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`${id}-${key}-tab`}
            aria-controls={`${id}-${key}`}
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              "-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
              tab === key
                ? "border-zinc-900 text-zinc-900"
                : "border-transparent text-zinc-500 hover:text-zinc-900"
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Both panels stay mounted so the form keeps its state when switching */}
      <div
        role="tabpanel"
        id={`${id}-preview`}
        aria-labelledby={`${id}-preview-tab`}
        hidden={tab !== "preview"}
        className={cn(
          "preview-canvas rounded-xl border border-zinc-200 px-4 py-10 sm:px-10",
          canvasClass
        )}
      >
        {preview}
      </div>
      <div
        role="tabpanel"
        id={`${id}-code`}
        aria-labelledby={`${id}-code-tab`}
        hidden={tab !== "code"}
        className="[&>div:first-child>.not-prose]:mt-0 [&_p]:mt-6 [&_p]:text-sm [&_p]:font-medium [&_p]:text-zinc-700 [&_p:first-child]:mt-0"
      >
        {code}
      </div>
    </div>
  );
};

export default PreviewTabs;
