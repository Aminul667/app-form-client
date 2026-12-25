import fs from "node:fs/promises";
import path from "node:path";
import {
  AlignLeft,
  ArrowRight,
  CalendarDays,
  ChevronsUpDown,
  CircleDot,
  Code2,
  FileCheck2,
  KeyRound,
  Layers,
  ListChecks,
  ListPlus,
  type LucideIcon,
  Search,
  ShieldCheck,
  SquareCheck,
  Tags,
  Terminal,
  TextCursorInput,
  ToggleRight,
  Upload,
  Accessibility,
} from "lucide-react";
import Link from "next/link";
import CodeBlock from "@/components/Shared/CodeBlock/CodeBlock";
import PreviewTabs from "@/components/docs/preview-tabs";
import CommandPill from "@/components/home/command-pill";
import HeroDemo from "@/components/home/hero-demo";
import { componentDocs } from "@/lib/docs";

const icons: Record<string, LucideIcon> = {
  "input-field": TextCursorInput,
  "password-field": KeyRound,
  textarea: AlignLeft,
  checkbox: SquareCheck,
  "checkbox-group": ListChecks,
  switch: ToggleRight,
  "radio-group": CircleDot,
  select: ChevronsUpDown,
  combobox: Search,
  "multi-select": Tags,
  "date-picker": CalendarDays,
  "file-uploader": Upload,
  "input-field-array": ListPlus,
};

const features = [
  {
    icon: Code2,
    title: "You own the code",
    text: "Fields are copied into your project, not hidden in node_modules. Restyle or change anything.",
  },
  {
    icon: ShieldCheck,
    title: "Type-safe end to end",
    text: "Field names, values and error messages are all typed from your Zod schema.",
  },
  {
    icon: Layers,
    title: "Radix or Base UI",
    text: "Works with both component libraries shadcn/ui offers, tested in fresh projects of each.",
  },
  {
    icon: Accessibility,
    title: "Accessible by default",
    text: "Labels are linked to their controls, and groups are labelled for screen readers.",
  },
  {
    icon: FileCheck2,
    title: "Errors that just show up",
    text: "Validation messages appear under the right field, including nested names like trip.dates.",
  },
  {
    icon: Terminal,
    title: "A careful CLI",
    text: "It adds only what you ask for, never overwrites your edits, and prints the shadcn/ui command you need.",
  },
];

const step3 = `<AppForm schema={schema} onSubmit={save}>
  {({ control, formState: { errors } }) => (
    <AppDatePicker
      name="startDate"
      label="Start date"
      control={control}
      errors={errors}
    />
  )}
</AppForm>`;

export default async function Home() {
  const heroSource = await fs.readFile(
    path.join(process.cwd(), "src/components/home/hero-demo.tsx"),
    "utf8",
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.12),transparent_60%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(244_244_245)_1px,transparent_1px),linear-gradient(to_bottom,rgb(244_244_245)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        />
        <div className="relative mx-auto grid max-w-screen-xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div>
            <Link
              href="/docs/components/date-picker"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 py-1 pl-1 pr-3 text-sm text-zinc-700 shadow-sm transition-colors hover:border-zinc-300"
            >
              <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">
                New
              </span>
              Date picker, with ranges
              <ArrowRight className="size-3.5 text-zinc-400" />
            </Link>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-950 text-balance sm:text-5xl lg:text-6xl">
              Type-safe form fields, copied into your project.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 text-pretty">
              Inputs, selects, date pickers, file uploads and more, wired to{" "}
              <strong className="font-semibold text-zinc-900">
                React Hook Form
              </strong>
              , <strong className="font-semibold text-zinc-900">Zod</strong> and{" "}
              <strong className="font-semibold text-zinc-900">shadcn/ui</strong>
              . One command adds a field. The code is yours.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/docs/installation"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800"
              >
                Get started <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/docs/components/input-field"
                className="inline-flex h-11 items-center rounded-lg border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
              >
                Browse components
              </Link>
            </div>
            <CommandPill
              command="npx app-form@latest init"
              className="mt-8 max-w-full"
            />
            <p className="mt-4 text-sm text-zinc-500">
              Works with shadcn/ui on Base UI or Radix · React 18 and 19 ·
              Next.js
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-xl shadow-zinc-950/5 backdrop-blur sm:p-6">
            <PreviewTabs
              className="my-0"
              canvasClass="px-4 py-6 sm:px-8"
              preview={<HeroDemo />}
              code={
                <CodeBlock
                  language="tsx"
                  title="team-form.tsx"
                  code={heroSource}
                  maxHeight
                  className="my-0"
                />
              }
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-screen-xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">How it works</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            From an empty file to a working form in three steps
          </h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="grid min-w-0 gap-6">
            {[
              {
                n: 1,
                title: "Add a field",
                text: "The CLI copies it into components/app-form/.",
                cmd: "npx app-form@latest add app-date-picker",
              },
              {
                n: 2,
                title: "Add its shadcn/ui pieces",
                text: "The CLI prints exactly which ones it needs.",
                cmd: "npx shadcn@latest add popover calendar label",
              },
            ].map((s) => (
              <div
                key={s.n}
                className="flex min-w-0 flex-col rounded-2xl border border-zinc-200 p-6"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 font-mono text-sm font-semibold text-zinc-900">
                  {s.n}
                </span>
                <h3 className="mt-4 font-semibold text-zinc-950">{s.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{s.text}</p>
                <CommandPill
                  command={s.cmd}
                  className="mt-4 w-full text-[13px]"
                />
              </div>
            ))}
          </div>
          <div className="flex min-w-0 flex-col rounded-2xl border border-zinc-200 p-6">
            <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 font-mono text-sm font-semibold text-zinc-900">
              3
            </span>
            <h3 className="mt-4 font-semibold text-zinc-950">
              Use it in your form
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Pass control and errors. That&apos;s the whole API.
            </p>
            <CodeBlock language="tsx" code={step3} className="mb-0 mt-4" />
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="border-y border-zinc-200 bg-zinc-50/60">
        <div className="mx-auto max-w-screen-xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-blue-600">Components</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Every field a form needs
              </h2>
              <p className="mt-3 text-zinc-600">
                Each one has a live demo, copy-ready code and a full props
                reference.
              </p>
            </div>
            <Link
              href="/docs/components/input-field"
              className="inline-flex items-center gap-1 text-sm font-medium text-zinc-900 hover:underline"
            >
              View all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {componentDocs.map((c) => {
              const Icon = icons[c.slug] ?? TextCursorInput;
              return (
                <Link
                  key={c.slug}
                  href={`/docs/components/${c.slug}`}
                  className="group min-w-0 rounded-xl border border-zinc-200 bg-white p-4 transition-all sm:p-5 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-600">
                    <Icon className="size-4.5" />
                  </span>
                  <p className="mt-4 font-medium text-zinc-950">{c.title}</p>
                  <p className="mt-1 hidden text-sm leading-relaxed text-zinc-600 sm:block">
                    {c.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-screen-xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">Why app-form</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            The boring parts of forms, done properly
          </h2>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <f.icon className="size-5 text-blue-600" />
              <h3 className="mt-3 font-semibold text-zinc-950">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-screen-xl overflow-hidden rounded-3xl bg-zinc-950 px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.35),transparent_60%)]"
          />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Build your next form in minutes
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-zinc-400">
              Set up once, then add fields as you need them.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/docs/installation"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                Read the docs <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/docs/examples/input-field"
                className="inline-flex h-11 items-center rounded-lg border border-zinc-700 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-900"
              >
                See examples
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
