"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppInputFieldArray from "@/components/app-form/fields/app-input-field-array";
import { Button } from "@/components/ui/button";

const schema = z.object({
  tags: z
    .array(z.string().min(1, "Tags can't be empty"))
    .min(1, "Add at least one tag"),
});

type FormValues = z.infer<typeof schema>;

export default function InputFieldArrayDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues>
        schema={schema}
        onSubmit={setValues}
        defaultValues={{ tags: [""] }}
        className="space-y-4"
      >
        {({ control, formState: { errors } }) => (
          <>
            <AppInputFieldArray
              name="tags"
              label="Tags"
              placeholder="e.g. react"
              addButtonText="Add tag"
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
