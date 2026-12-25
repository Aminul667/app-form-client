"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppSelectItem from "@/components/app-form/fields/app-select-item";
import AppDatePicker from "@/components/app-form/fields/app-date-picker";
import AppSwitch from "@/components/app-form/fields/app-switch";
import { Button } from "@/components/ui/button";

const roles = [
  { label: "Engineer", value: "engineer" },
  { label: "Designer", value: "designer" },
  { label: "Product manager", value: "pm" },
];

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string({ message: "Select a role" }),
  startDate: z.date({ message: "Pick a start date" }),
  remote: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export default function HeroDemo() {
  const [values, setValues] = useState<FormValues>();

  return (
    <AppForm<FormValues>
      schema={schema}
      onSubmit={setValues}
      defaultValues={{ name: "", remote: true }}
      className="space-y-4"
    >
      {({ register, control, formState: { errors } }) => (
        <>
          <AppInputField name="name" label="Full name" placeholder="Ada Lovelace" register={register} errors={errors} />
          <AppSelectItem name="role" label="Role" placeholder="Select a role" options={roles} control={control} errors={errors} />
          <AppDatePicker name="startDate" label="Start date" minDate={new Date()} control={control} errors={errors} />
          <AppSwitch name="remote" label="Remote" description="Work from anywhere." control={control} errors={errors} />
          <Button type="submit" className="w-full">Add teammate</Button>
          {values && (
            <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              ✓ Valid! {values.name} starts on {values.startDate.toLocaleDateString()}.
            </p>
          )}
        </>
      )}
    </AppForm>
  );
}
