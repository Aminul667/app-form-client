"use client";

import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import CopyButton from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

type CodeBlockProps = {
  code: string;
  language?: string;
  /** Shown in the header instead of the language, e.g. a file name */
  title?: string;
  className?: string;
  /** Cap the height and scroll inside the block */
  maxHeight?: boolean;
};

const CodeBlock = ({
  code,
  language = "text",
  title,
  className,
  maxHeight = false,
}: CodeBlockProps) => {
  const source = code.trim();
  const markdown = `\`\`\`${language}\n${source}\n\`\`\``;

  return (
    <div
      className={cn(
        "not-prose my-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-sm",
        className
      )}
    >
      <div className="flex h-10 items-center justify-between border-b border-zinc-800 pl-4 pr-1.5">
        <span className="font-mono text-xs text-zinc-400">
          {title ?? language}
        </span>
        <CopyButton value={source} />
      </div>

      <ReactMarkdown
        rehypePlugins={[rehypeHighlight]}
        components={{
          pre: ({ children }) => (
            <pre
              className={cn(
                "overflow-x-auto p-4 text-[13px] leading-6",
                maxHeight && "max-h-[480px] overflow-y-auto"
              )}
            >
              {children}
            </pre>
          ),
          // Drop the `hljs` class: its theme background and padding would
          // fight the block's own; token colours still apply to the spans
          code: ({ children }) => (
            <code className="font-mono text-zinc-100">{children}</code>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
};

export default CodeBlock;
