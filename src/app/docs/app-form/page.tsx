import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/Shared/CodeBlock/CodeBlock";
import DocPage, { Callout, H2 } from "@/components/docs/doc-page";
import PropsTable from "@/components/docs/props-table";
import { PropDoc } from "@/lib/docs";

export const metadata: Metadata = {
  title: "AppForm",
  description: "The form wrapper every app-form field goes inside.",
};

const props: PropDoc[] = [
  { name: "schema", type: "ZodType<T>", required: true, description: "Zod schema for the form. Values and errors are typed from it." },
  { name: "onSubmit", type: "SubmitHandler<T>", required: true, description: "Called with the parsed values when validation passes." },
  { name: "children", type: "(methods: UseFormReturn<T>) => ReactNode", required: true, description: "Render function. Gets everything `useForm` returns: `register`, `control`, `formState`, `watch`, `setValue`..." },
  { name: "defaultValues", type: "DefaultValues<T>", description: "Starting values, e.g. `{ tags: [\"\"] }` for a field array." },
  { name: "className", type: "string", description: "Classes for the `<form>` element." },
  { name: "onMethods", type: "(methods: UseFormReturn<T>) => void", description: "Called once on mount with the form methods, so code outside the form can use them." },
];

const basic = `"use client";

import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppSelectItem from "@/components/app-form/fields/app-select-item";
import { Button } from "@/components/ui/button";

const schema = z.object({
  email: z.email("Enter a valid email"),
  role: z.string({ message: "Select a role" }),
});

type FormValues = z.infer<typeof schema>;

export default function InviteForm() {
  const onSubmit = async (data: FormValues) => {
    await fetch("/api/invite", { method: "POST", body: JSON.stringify(data) });
  };

  return (
    <AppForm<FormValues>
      schema={schema}
      onSubmit={onSubmit}
      defaultValues={{ email: "" }}
      className="space-y-4"
    >
      {({ register, control, formState: { errors, isSubmitting } }) => (
        <>
          <AppInputField name="email" label="Email" register={register} errors={errors} />
          <AppSelectItem
            name="role"
            label="Role"
            options={[
              { label: "Admin", value: "admin" },
              { label: "Member", value: "member" },
            ]}
            control={control}
            errors={errors}
          />
          <Button type="submit" disabled={isSubmitting}>
            Send invite
          </Button>
        </>
      )}
    </AppForm>
  );
}`;

const outside = `const [form, setForm] = useState<UseFormReturn<FormValues>>();

<AppForm<FormValues> schema={schema} onSubmit={onSubmit} onMethods={setForm}>
  {/* fields */}
</AppForm>

<Button type="button" onClick={() => form?.reset()}>
  Reset
</Button>`;

export default function AppFormPage() {
  return (
    <DocPage
      href="/docs/app-form"
      eyebrow="Getting Started"
      title="AppForm"
      description="The form wrapper. It creates a React Hook Form form from your Zod schema and hands the form methods to its fields."
      toc={[
        { id: "usage", title: "Usage" },
        { id: "register-or-control", title: "register or control?" },
        { id: "outside", title: "Using the form from outside" },
        { id: "props", title: "Props" },
      ]}
    >
      <p>
        <code>AppForm</code> is added automatically with your first field. It
        calls <code>useForm</code> with <code>zodResolver(schema)</code> and
        renders a <code>&lt;form&gt;</code>.
      </p>

      <H2 id="usage">Usage</H2>
      <p>
        Pass the values type as a generic, so field names are checked: a typo
        in <code>name</code> is a type error.
      </p>
      <CodeBlock language="tsx" title="invite-form.tsx" code={basic} />

      <H2 id="register-or-control">register or control?</H2>
      <p>
        <Link href="/docs/components/input-field">Input Field</Link> and{" "}
        <Link href="/docs/components/textarea">Textarea</Link> are native
        inputs and take <code>register</code>. Every other field is a
        controlled component and takes <code>control</code>. Each component
        page lists what it needs under Props.
      </p>

      <H2 id="outside">Using the form from outside</H2>
      <p>
        Inside the render function you already have every method. To reset or
        fill the form from elsewhere, for example a button outside it, use{" "}
        <code>onMethods</code>:
      </p>
      <CodeBlock language="tsx" code={outside} />
      <Callout>
        <p>
          See the <Link href="/docs/examples/basic-functions" className="font-medium underline underline-offset-4">form methods</Link> and{" "}
          <Link href="/docs/examples/watch" className="font-medium underline underline-offset-4">watching values</Link> examples for{" "}
          <code>setValue</code>, <code>reset</code>, <code>trigger</code> and <code>watch</code> in action.
        </p>
      </Callout>

      <H2 id="props">Props</H2>
      <PropsTable props={props} />
    </DocPage>
  );
}
