import { PropDoc } from "@/lib/docs";
import InlineMarkdown from "./inline-markdown";

/** Props reference. Stacks into cards on small screens. */
const PropsTable = ({ props }: { props: PropDoc[] }) => (
  <div className="not-prose my-6 overflow-hidden rounded-xl border border-zinc-200">
    <table className="w-full text-left text-sm">
      <thead className="hidden bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500 md:table-header-group">
        <tr>
          <th className="px-4 py-2.5 font-medium">Prop</th>
          <th className="px-4 py-2.5 font-medium">Type</th>
          <th className="px-4 py-2.5 font-medium">Default</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-200">
        {props.map((p) => (
          <tr key={p.name} className="block px-4 py-3 md:table-row md:p-0">
            <td className="block align-top md:table-cell md:w-1/4 md:px-4 md:py-3">
              <code className="font-mono text-[13px] font-semibold text-zinc-900">
                {p.name}
              </code>
              {p.required && (
                <span className="ml-1.5 rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                  required
                </span>
              )}
            </td>
            <td className="mt-1 block align-top md:table-cell md:px-4 md:py-3">
              <code className="font-mono text-[13px] text-violet-700 break-words">
                {p.type}
              </code>
              <p className="mt-1 text-zinc-600">
                <InlineMarkdown text={p.description} />
              </p>
            </td>
            <td className="mt-1 block align-top md:table-cell md:w-[18%] md:px-4 md:py-3">
              <span className="text-xs text-zinc-400 md:hidden">Default: </span>
              {p.default ? (
                <code className="font-mono text-[13px] text-zinc-700">{p.default}</code>
              ) : (
                <span className="text-zinc-400">—</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default PropsTable;
