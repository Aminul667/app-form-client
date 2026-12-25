"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppSelectItem from "@/components/app-form/fields/app-select-item";
import { Button } from "@/components/ui/button";

const countries = [
  { label: "United States", value: "us" },
  { label: "United Kingdom", value: "uk" },
  { label: "Canada", value: "ca" },
  { label: "Australia", value: "au" },
];

// Number values: parseValue={Number} turns the selection back into a number
const teamSizes = [
  { label: "Just me", value: 1 },
  { label: "2–10 people", value: 10 },
  { label: "11–50 people", value: 50 },
];

const schema = z.object({
  country: z.string({ message: "Select a country" }),
  teamSize: z.number({ message: "Select a team size" }),
});

type FormValues = z.infer<typeof schema>;

export default function SelectDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues> schema={schema} onSubmit={setValues} className="space-y-4">
        {({ control, formState: { errors } }) => (
          <>
            <AppSelectItem
              name="country"
              label="Country"
              placeholder="Select a country"
              options={countries}
              control={control}
              errors={errors}
            />
            <AppSelectItem
              name="teamSize"
              label="Team size"
              placeholder="Select a team size"
              options={teamSizes}
              parseValue={Number}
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
