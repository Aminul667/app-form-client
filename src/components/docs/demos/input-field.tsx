"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Enter a valid email"),
  // type="number" stores a number (NaN when empty), so the message covers both
  age: z.number({ message: "Enter your age" }).int().min(18, "You must be at least 18"),
});

type FormValues = z.infer<typeof schema>;

export default function InputFieldDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues> schema={schema} onSubmit={setValues} className="space-y-4">
        {({ register, formState: { errors } }) => (
          <>
            <AppInputField name="name" label="Name" placeholder="Ada Lovelace" register={register} errors={errors} />
            <AppInputField name="email" type="email" label="Email" placeholder="ada@example.com" register={register} errors={errors} />
            <AppInputField name="age" type="number" label="Age" placeholder="18" register={register} errors={errors} />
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
