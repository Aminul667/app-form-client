"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppMultiSelect from "@/components/app-form/fields/app-multi-select";
import { Button } from "@/components/ui/button";

const skills = [
  { label: "React", value: "react" },
  { label: "TypeScript", value: "typescript" },
  { label: "Node.js", value: "node" },
  { label: "Python", value: "python" },
  { label: "Go", value: "go" },
  { label: "Rust", value: "rust" },
  { label: "SQL", value: "sql" },
];

const schema = z.object({
  skills: z
    .array(z.string())
    .min(1, "Pick at least one skill")
    .max(3, "Pick up to 3 skills"),
});

type FormValues = z.infer<typeof schema>;

export default function MultiSelectDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues>
        schema={schema}
        onSubmit={setValues}
        defaultValues={{ skills: [] }}
        className="space-y-4"
      >
        {({ control, formState: { errors } }) => (
          <>
            <AppMultiSelect
              name="skills"
              label="Top skills (up to 3)"
              placeholder="Select your skills"
              searchPlaceholder="Search skills..."
              options={skills}
              maxSelected={3}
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
