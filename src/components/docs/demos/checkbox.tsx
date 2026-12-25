"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppCheckbox from "@/components/app-form/fields/app-checkbox";
import { Button } from "@/components/ui/button";

const schema = z.object({
  terms: z.boolean().refine((v) => v, "You must accept the terms"),
  marketing: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export default function CheckboxDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues>
        schema={schema}
        onSubmit={setValues}
        defaultValues={{ terms: false, marketing: false }}
        className="space-y-4"
      >
        {({ control, formState: { errors } }) => (
          <>
            <AppCheckbox name="terms" label="I accept the terms and conditions" control={control} errors={errors} />
            <AppCheckbox name="marketing" label="Send me product news" control={control} errors={errors} />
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
