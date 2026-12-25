import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/Shared/CodeBlock/CodeBlock";
import DocPage, { Callout, H2 } from "@/components/docs/doc-page";
import { componentDocs } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Introduction",
  description: "What app-form is, how it works and what it includes.",
};

const quickLook = `"use client";

import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppDatePicker from "@/components/app-form/fields/app-date-picker";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  startDate: z.date({ message: "Pick a start date" }),
});

type FormValues = z.infer<typeof schema>;

export default function JoinForm() {
  return (
    <AppForm<FormValues> schema={schema} onSubmit={(data) => console.log(data)}>
      {({ register, control, formState: { errors } }) => (
        <>
          <AppInputField name="name" label="Name" register={register} errors={errors} />
          <AppDatePicker name="startDate" label="Start date" control={control} errors={errors} />
          <Button type="submit">Join</Button>
        </>
      )}
    </AppForm>
  );
}`;

export default function IntroductionPage() {
  return (
    <DocPage
      href="/docs"
      eyebrow="Getting Started"
      title="Introduction"
      description="Form fields for React Hook Form, Zod and shadcn/ui that you copy into your project and own."
      toc={[
        { id: "what-it-is", title: "What it is" },
        { id: "how-it-works", title: "How it works" },
        { id: "quick-look", title: "A quick look" },
        { id: "components", title: "Components" },
        { id: "requirements", title: "Requirements" },
      ]}
    >
      <H2 id="what-it-is">What it is</H2>
      <p>
        Every form needs the same wiring: a label, the input, its value in the
        form state, and the validation message underneath.{" "}
        <strong>app-form</strong> gives you that wiring as ready-made fields.
        Each one wraps a shadcn/ui component and connects it to React Hook Form
        and your Zod schema.
      </p>
      <p>
        Like shadcn/ui, it isn&apos;t a library you import from{" "}
        <code>node_modules</code>. A CLI copies the field files into{" "}
        <code>components/app-form/</code>, and from then on they&apos;re your
        code: restyle them, rename props or change behavior.
      </p>

      <H2 id="how-it-works">How it works</H2>
      <ol>
        <li>
          <strong>Add a field</strong> with{" "}
          <code>npx app-form add app-date-picker</code>. The CLI copies it, along
          with the shared <code>AppForm</code> wrapper and types.
        </li>
        <li>
          <strong>Add the shadcn/ui pieces it uses.</strong> The CLI prints the
          exact <code>npx shadcn add</code> command.
        </li>
        <li>
          <strong>Use it</strong> inside <code>AppForm</code>, which creates the
          form from your Zod schema and passes <code>register</code>,{" "}
          <code>control</code> and <code>errors</code> to its children.
        </li>
      </ol>

      <H2 id="quick-look">A quick look</H2>
      <p>
        A schema, a form and two fields. Values and error messages are typed
        from the schema.
      </p>
      <CodeBlock language="tsx" title="join-form.tsx" code={quickLook} />

      <H2 id="components">Components</H2>
      <div className="not-prose grid gap-3 sm:grid-cols-2">
        {componentDocs.map((c) => (
          <Link
            key={c.slug}
            href={`/docs/components/${c.slug}`}
            className="rounded-xl border border-zinc-200 p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
          >
            <p className="font-medium text-zinc-950">{c.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              {c.description}
            </p>
          </Link>
        ))}
      </div>

      <H2 id="requirements">Requirements</H2>
      <ul>
        <li>React 18 or 19, with Tailwind CSS and shadcn/ui set up. Next.js works out of the box.</li>
        <li>
          <code>react-hook-form</code> 7.62+, <code>zod</code> v4 and{" "}
          <code>@hookform/resolvers</code> 5, 6 or 7.
        </li>
        <li>
          Either shadcn/ui component library: <strong>Base UI</strong> (the
          default for new projects) or <strong>Radix</strong>.
        </li>
      </ul>
      <Callout>
        <p>
          Ready? Follow the <Link href="/docs/installation" className="font-medium text-zinc-950 underline underline-offset-4">installation guide</Link>.
          It takes a few minutes.
        </p>
      </Callout>
    </DocPage>
  );
}
