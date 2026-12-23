import { ReactNode } from "react";

// Keep in sync with app-form/src/component-registry.ts
const components = [
  { name: "app-form", description: "Core form wrapper (installed automatically)" },
  { name: "app-input-field", description: "Text / number / email input" },
  { name: "app-textarea", description: "Multi-line text" },
  { name: "app-checkbox", description: "Single checkbox" },
  { name: "app-checkbox-group", description: "Multiple-choice checkboxes" },
  { name: "app-switch", description: "Toggle switch" },
  { name: "app-radio-group", description: "Single-choice radio group" },
  { name: "app-select-item", description: "Select dropdown" },
  { name: "app-combobox", description: "Searchable single select" },
  { name: "app-multi-select", description: "Searchable multi select with chips" },
  { name: "app-date-picker", description: "Date or date range picker" },
  { name: "app-file-uploader", description: "File / image upload with previews" },
  { name: "app-input-field-array", description: "Dynamic list of inputs" },
];

// Union of every `shadcn` entry in the registry
const allShadcnComponents =
  "input label checkbox select textarea switch radio-group popover command button calendar";

const Command = ({ tool, args }: { tool: string; args?: string }) => (
  <div className="bg-slate-900 text-white rounded-lg px-4 py-3 font-mono text-sm overflow-x-auto whitespace-nowrap">
    <span className="text-slate-400">$</span>{" "}
    <span className="text-blue-400">{tool}</span>
    {args && (
      <>
        {" "}
        <span className="text-green-400">{args}</span>
      </>
    )}
  </div>
);

const InlineCode = ({ children }: { children: ReactNode }) => (
  <code className="bg-slate-100 px-1.5 py-0.5 rounded text-blue-600 font-mono text-[0.9em]">
    {children}
  </code>
);

const steps: { title: string; body: ReactNode }[] = [
  {
    title: "Set up shadcn/ui",
    body: (
      <>
        <Command tool="npx shadcn@latest" args="init" />
        <p className="text-sm text-slate-600">
          Skip this if your project already uses shadcn/ui. It sets up Tailwind
          CSS, the <InlineCode>@/</InlineCode> import alias and{" "}
          <InlineCode>lib/utils.ts</InlineCode>, all of which the generated
          components rely on. Both component libraries shadcn offers, Base UI
          (the default) and Radix, are supported.
        </p>
      </>
    ),
  },
  {
    title: "Install peer dependencies",
    body: (
      <>
        <Command
          tool="npm install"
          args="react-hook-form zod @hookform/resolvers lucide-react"
        />
        <p className="text-sm text-slate-600">
          Requires zod v4. <InlineCode>lucide-react</InlineCode> is only used by
          the combobox, multi-select, file uploader and input field array.
        </p>
      </>
    ),
  },
  {
    title: "Install the package",
    body: <Command tool="npm install" args="app-form" />,
  },
  {
    title: "List available components",
    body: (
      <>
        <Command tool="npx app-form" args="list" />
        <div className="bg-slate-50 rounded-lg px-4 py-3 text-sm border border-slate-200 grid sm:grid-cols-2 gap-x-6 gap-y-1">
          {components.map((c) => (
            <p key={c.name} className="truncate">
              <span className="font-mono text-slate-800">{c.name}</span>{" "}
              <span className="text-slate-500">· {c.description}</span>
            </p>
          ))}
        </div>
      </>
    ),
  },
  {
    title: "Add components as needed",
    body: (
      <>
        <Command tool="npx app-form add" args="app-input-field app-textarea" />
        <p className="text-sm text-slate-600">
          Files are copied into <InlineCode>components/app-form/</InlineCode>{" "}
          (or <InlineCode>src/components/app-form/</InlineCode>) and are yours to
          edit. The core <InlineCode>app-form</InlineCode> is added
          automatically. Or install everything at once with{" "}
          <InlineCode>npx app-form init</InlineCode>.
        </p>
        <p className="text-sm text-slate-600">
          Existing files are kept. To update them after upgrading app-form, add{" "}
          <InlineCode>--overwrite</InlineCode>: files that differ from the
          template (including the shared core and types) are replaced, and local
          edits are lost.
        </p>
      </>
    ),
  },
  {
    title: "Add the shadcn/ui components they use",
    body: (
      <>
        <Command tool="npx shadcn@latest add" args="input label" />
        <p className="text-sm text-slate-600">
          After each install the CLI prints exactly which shadcn/ui components
          are needed, ready to copy. If you ran{" "}
          <InlineCode>npx app-form init</InlineCode>, you need all of them:
        </p>
        <Command tool="npx shadcn@latest add" args={allShadcnComponents} />
      </>
    ),
  },
];

const Installation = () => {
  return (
    <section
      id="installation"
      className="bg-slate-50 border-y border-slate-200"
    >
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
            Get started in minutes
          </h2>
          <p className="text-lg text-slate-600">
            Set up the prerequisites once, then add form components as you need
            them.
          </p>
        </div>

        <ol className="space-y-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-xl border-2 border-slate-300 bg-white p-6 shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  {step.body}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Installation;
