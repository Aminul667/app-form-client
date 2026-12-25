"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppTextarea from "@/components/app-form/fields/app-textarea";
import { Button } from "@/components/ui/button";

const schema = z.object({
  bio: z
    .string()
    .min(20, "Write at least 20 characters")
    .max(200, "Keep it under 200 characters"),
});

type FormValues = z.infer<typeof schema>;

export default function TextareaDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues> schema={schema} onSubmit={setValues} className="space-y-4">
        {({ register, formState: { errors } }) => (
          <>
            <AppTextarea
              name="bio"
              label="Bio"
              placeholder="Tell us a little about yourself"
              rows={4}
              register={register}
              errors={errors}
            />
            <Button type="submit" className="w-full">Submit</Button>
          </>
        )}
      </AppForm>
      {values && (
        <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-lg bg-zinc-950 p-4 text-xs text-zinc-100">
          {JSON.stringify(values, null, 2)}
        </pre>
      )}
    </div>
  );
}
