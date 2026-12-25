"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppPasswordField from "@/components/app-form/fields/app-password-field";
import { Button } from "@/components/ui/button";

// One list drives both the checklist and the schema, so they always agree
const rules = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "An uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { label: "A number", test: (v: string) => /[0-9]/.test(v) },
];

const schema = z
  .object({
    password: z
      .string({ message: "Enter a password" })
      .refine((v) => rules.every((r) => r.test(v)), "Password doesn't meet the rules above"),
    confirmPassword: z.string().min(1, "Repeat your password"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

export default function PasswordFieldDemo() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues>
        schema={schema}
        onSubmit={() => setSaved(true)}
        defaultValues={{ password: "", confirmPassword: "" }}
        className="space-y-4"
      >
        {({ control, formState: { errors } }) => (
          <>
            <AppPasswordField
              name="password"
              label="New password"
              autoComplete="new-password"
              requirements={rules}
              control={control}
              errors={errors}
            />
            <AppPasswordField
              name="confirmPassword"
              label="Confirm password"
              autoComplete="new-password"
              control={control}
              errors={errors}
            />
            <Button type="submit" className="w-full">Set password</Button>
          </>
        )}
      </AppForm>
      {saved && (
        <p className="mt-6 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          Password accepted.
        </p>
      )}
    </div>
  );
}
