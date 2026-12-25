"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppSwitch from "@/components/app-form/fields/app-switch";
import { Button } from "@/components/ui/button";

const schema = z.object({
  newsletter: z.boolean(),
  securityAlerts: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export default function SwitchDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues>
        schema={schema}
        onSubmit={setValues}
        defaultValues={{ newsletter: false, securityAlerts: true }}
        className="space-y-5"
      >
        {({ control, formState: { errors } }) => (
          <>
            <AppSwitch
              name="newsletter"
              label="Newsletter"
              description="Product updates, once a month."
              control={control}
              errors={errors}
            />
            <AppSwitch
              name="securityAlerts"
              label="Security alerts"
              description="Emails about sign-ins from new devices."
              control={control}
              errors={errors}
            />
            <Button type="submit" className="w-full">Save preferences</Button>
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
