import type { Metadata } from "next";
import Link from "next/link";
import { ReactNode } from "react";
import CommandTabs from "@/components/docs/command-tabs";
import DocPage, { Callout } from "@/components/docs/doc-page";
import { allShadcnComponents } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Installation",
  description: "Set up app-form in a React or Next.js project with shadcn/ui.",
};

const Step = ({ n, id, title, children }: { n: number; id: string; title: string; children: ReactNode }) => (
  <section className="relative pl-12">
    <span
      aria-hidden
      className="absolute left-0 top-0 flex size-8 items-center justify-center rounded-full border border-zinc-200 bg-white font-mono text-sm font-semibold text-zinc-900 shadow-sm"
    >
      {n}
    </span>
    <h2 id={id} className="scroll-mt-24 mt-0! border-0! pb-0! text-lg!">
      {title}
    </h2>
    <div className="mt-2 space-y-3">{children}</div>
  </section>
);

export default function InstallationPage() {
  return (
    <DocPage
      href="/docs/installation"
      eyebrow="Getting Started"
      title="Installation"
      description="Set up the prerequisites once, then add fields as you need them."
      toc={[
        { id: "shadcn", title: "Set up shadcn/ui" },
        { id: "peers", title: "Install peer dependencies" },
        { id: "add", title: "Add fields" },
        { id: "shadcn-components", title: "Add shadcn/ui components" },
        { id: "use", title: "Use them" },
      ]}
    >
      <div className="space-y-12 border-l border-zinc-200 pl-0 [&>section]:-ml-4">
        <Step n={1} id="shadcn" title="Set up shadcn/ui">
          <p>Skip this if your project already uses shadcn/ui.</p>
          <CommandTabs command="npx shadcn@latest init" />
          <p>
            It sets up Tailwind CSS, the <code>@/</code> import alias and{" "}
            <code>lib/utils.ts</code>, which the fields rely on. Both component
            libraries shadcn offers work: Base UI (the default) and Radix.
          </p>
        </Step>

        <Step n={2} id="peers" title="Install peer dependencies">
          <CommandTabs command="npm install react-hook-form zod @hookform/resolvers lucide-react" />
          <p>
            Requires Zod v4. <code>lucide-react</code> provides the icons in the
            password field, combobox, multi-select, date picker, file uploader and field array.
          </p>
        </Step>

        <Step n={3} id="add" title="Add fields">
          <p>Add the fields you need, one or several at a time:</p>
          <CommandTabs command="npx app-form@latest add app-input-field app-date-picker" />
          <p>
            They&apos;re copied to <code>components/app-form/</code> (or{" "}
            <code>src/components/app-form/</code>), together with the shared{" "}
            <code>AppForm</code> wrapper. To add every field at once:
          </p>
          <CommandTabs command="npx app-form@latest init" />
          <p>
            See all the fields with <code>npx app-form list</code>, or browse
            them in the <Link href="/docs/components/input-field">components</Link> section.
          </p>
        </Step>

        <Step n={4} id="shadcn-components" title="Add the shadcn/ui components they use">
          <p>
            After adding fields, the CLI prints the exact command, e.g.:
          </p>
          <CommandTabs command="npx shadcn@latest add input label popover calendar" />
          <p>If you ran <code>init</code>, you need all of them:</p>
          <CommandTabs command={`npx shadcn@latest add ${allShadcnComponents.join(" ")}`} />
        </Step>

        <Step n={5} id="use" title="Use them">
          <p>
            Build a form with <Link href="/docs/app-form">AppForm</Link> and
            your Zod schema. Each component page has a live demo you can copy.
          </p>
        </Step>
      </div>

      <Callout title="Updating after an upgrade">
        <p>
          Existing files are never overwritten by default. To pull in a newer
          version of a field, re-run <code>add</code> or <code>init</code> with{" "}
          <code>--overwrite</code>. Files that differ are replaced, so commit
          your local edits first. See the <Link href="/docs/cli" className="font-medium underline underline-offset-4">CLI</Link> page.
        </p>
      </Callout>
    </DocPage>
  );
}
