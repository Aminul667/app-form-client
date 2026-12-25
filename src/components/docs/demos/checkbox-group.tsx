"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppCheckboxGroup from "@/components/app-form/fields/app-checkbox-group";
import { Button } from "@/components/ui/button";

const interests = [
  { label: "Design", value: "design" },
  { label: "Engineering", value: "engineering" },
  { label: "Marketing", value: "marketing" },
  { label: "Sales", value: "sales" },
];

const schema = z.object({
  interests: z.array(z.string()).min(1, "Pick at least one interest"),
});

type FormValues = z.infer<typeof schema>;

export default function CheckboxGroupDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues>
        schema={schema}
        onSubmit={setValues}
        defaultValues={{ interests: [] }}
        className="space-y-4"
      >
        {({ control, formState: { errors } }) => (
          <>
            <AppCheckboxGroup
              name="interests"
              label="What are you interested in?"
              options={interests}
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
