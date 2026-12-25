import type { Metadata } from "next";
import CodeBlock from "@/components/Shared/CodeBlock/CodeBlock";
import CommandTabs from "@/components/docs/command-tabs";
import DocPage, { Callout, H2 } from "@/components/docs/doc-page";
import { componentDocs } from "@/lib/docs";

export const metadata: Metadata = {
  title: "CLI",
  description: "app-form's commands: list, add, init and --overwrite.",
};

const addOutput = `✅ Installed: components/app-form/app-form.tsx
✅ Installed: components/app-form/fields/app-date-picker.tsx
⚠️ Requires external dependencies: lucide-react
👉 Run: npm install lucide-react

🎨 Required shadcn/ui components:

  app-date-picker → popover, calendar, label

👉 Install any you don't already have:
   npx shadcn@latest add popover calendar label`;

const skippedOutput = `✔ Up to date: components/app-form/app-form.tsx
⚠️ Skipped (exists, differs): components/app-form/fields/app-date-picker.tsx

⚠️ 1 existing file differs from this version of app-form and was kept.
👉 To replace it (your local edits will be lost), re-run:
   npx app-form add app-date-picker --overwrite`;

export default function CliPage() {
  return (
    <DocPage
      href="/docs/cli"
      eyebrow="Getting Started"
      title="CLI"
      description="Three commands: list the fields, add some, or add them all."
      toc={[
        { id: "list", title: "list" },
        { id: "add", title: "add" },
        { id: "init", title: "init" },
        { id: "overwrite", title: "Updating files" },
        { id: "options", title: "Options" },
      ]}
    >
      <H2 id="list">list</H2>
      <p>Shows every field you can add.</p>
      <CommandTabs command="npx app-form@latest list" />
      <div className="not-prose overflow-hidden rounded-xl border border-zinc-200">
        <table className="w-full text-sm">
          <tbody className="divide-y divide-zinc-200">
            {componentDocs.map((c) => (
              <tr key={c.slug}>
                <td className="w-52 px-4 py-2 font-mono text-[13px] text-zinc-900">{c.registryName}</td>
                <td className="px-4 py-2 text-zinc-600">{c.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 id="add">add</H2>
      <p>
        Copies one or more fields into your project, plus the shared{" "}
        <code>app-form.tsx</code> if you don&apos;t have it yet.
        All names are checked before anything is copied.
      </p>
      <CommandTabs command="npx app-form@latest add app-input-field app-date-picker" />
      <p>
        Files go to <code>components/app-form/</code>, or{" "}
        <code>src/components/app-form/</code> if your project has a{" "}
        <code>src</code> folder. Afterwards the CLI tells you what else the
        fields need:
      </p>
      <CodeBlock language="text" title="output" code={addOutput} />

      <H2 id="init">init</H2>
      <p>Adds every field at once.</p>
      <CommandTabs command="npx app-form@latest init" />

      <H2 id="overwrite">Updating files</H2>
      <p>
        Your copies are never replaced by default. Running <code>add</code>{" "}
        again reports files that already match as up to date, and keeps files
        that differ, whether you edited them or they came from an older app-form:
      </p>
      <CodeBlock language="text" title="output" code={skippedOutput} />
      <p>
        To update them to the current templates, add <code>--overwrite</code>:
      </p>
      <CommandTabs command="npx app-form@latest init --overwrite" />
      <Callout title="Commit first">
        <p>
          <code>--overwrite</code> replaces every file that differs, including
          the shared <code>app-form.tsx</code>. Local edits to those files are
          lost.
        </p>
        <p>
          If your project has an <code>app-form.types.ts</code> from version
          2.6.0 or earlier, keep it until every field is updated and nothing
          imports it. New fields contain their own types.
        </p>
      </Callout>

      <H2 id="options">Options</H2>
      <div className="not-prose overflow-hidden rounded-xl border border-zinc-200">
        <table className="w-full text-sm">
          <tbody className="divide-y divide-zinc-200">
            {[
              ["-o, --overwrite", "Replace existing files that differ from the template."],
              ["-h, --help", "Show the usage."],
              ["-v, --version", "Show the installed app-form version."],
            ].map(([flag, text]) => (
              <tr key={flag}>
                <td className="w-52 px-4 py-2 font-mono text-[13px] text-zinc-900">{flag}</td>
                <td className="px-4 py-2 text-zinc-600">{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DocPage>
  );
}
