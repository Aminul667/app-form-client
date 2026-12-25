import { Fragment } from "react";

/** Renders `code` spans in short strings like prop descriptions. */
const InlineMarkdown = ({ text }: { text: string }) => (
  <>
    {text.split(/(`[^`]+`)/).map((part, i) =>
      part.startsWith("`") && part.endsWith("`") ? (
        <code
          key={i}
          className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-[0.85em] text-zinc-800"
        >
          {part.slice(1, -1)}
        </code>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      )
    )}
  </>
);

export default InlineMarkdown;
