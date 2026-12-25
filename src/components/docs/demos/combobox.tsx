"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppCombobox from "@/components/app-form/fields/app-combobox";
import { Button } from "@/components/ui/button";

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
  { label: "Nuxt", value: "nuxt" },
  { label: "SvelteKit", value: "sveltekit" },
  { label: "SolidStart", value: "solid" },
  { label: "Angular", value: "angular" },
  { label: "Gatsby", value: "gatsby" },
];

const schema = z.object({
  framework: z.string({ message: "Select a framework" }),
});

type FormValues = z.infer<typeof schema>;

export default function ComboboxDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues> schema={schema} onSubmit={setValues} className="space-y-4">
        {({ control, formState: { errors } }) => (
          <>
            <AppCombobox
              name="framework"
              label="Framework"
              placeholder="Select a framework"
              searchPlaceholder="Search frameworks..."
              options={frameworks}
              clearable
              control={control}
              errors={errors}
            />
            <Button type="submit" className="w-full">Submit</Button>
          </>
        )}
      </AppForm>
      {values && (
        <pre className="mt-6 overflow-x-auto rounded-lg bg-zinc-950 p-4 text-xs text-zinc-100">
          {JSON.stringify(values, null, 2)}
        </pre>
      )}
    </div>
  );
}
