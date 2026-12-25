"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppRadioGroup from "@/components/app-form/fields/app-radio-group";
import { Button } from "@/components/ui/button";

const plans = [
  { label: "Free: for side projects", value: "free" },
  { label: "Pro: for growing teams", value: "pro" },
  { label: "Enterprise: for large organisations", value: "enterprise" },
];

const schema = z.object({
  plan: z.enum(["free", "pro", "enterprise"], { message: "Choose a plan" }),
});

type FormValues = z.infer<typeof schema>;

export default function RadioGroupDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues> schema={schema} onSubmit={setValues} className="space-y-4">
        {({ control, formState: { errors } }) => (
          <>
            <AppRadioGroup name="plan" label="Plan" options={plans} control={control} errors={errors} />
            <Button type="submit" className="w-full">Continue</Button>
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
