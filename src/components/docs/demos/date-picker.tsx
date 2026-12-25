"use client";

import { useState } from "react";
import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppDatePicker from "@/components/app-form/fields/app-date-picker";
import { Button } from "@/components/ui/button";

const schema = z.object({
  birthDate: z.date({ message: "Pick your date of birth" }),
  stay: z.object(
    { from: z.date(), to: z.date() },
    { message: "Pick your check-in and check-out dates" }
  ),
});

type FormValues = z.infer<typeof schema>;

export default function DatePickerDemo() {
  const [values, setValues] = useState<FormValues>();
  const today = new Date();

  return (
    <div className="mx-auto w-full max-w-sm">
      <AppForm<FormValues> schema={schema} onSubmit={setValues} className="space-y-4">
        {({ control, formState: { errors } }) => (
          <>
            {/* Past dates only, with month and year dropdowns */}
            <AppDatePicker
              name="birthDate"
              label="Date of birth"
              placeholder="Select your date of birth"
              maxDate={today}
              captionLayout="dropdown"
              control={control}
              errors={errors}
            />
            {/* A { from, to } range from today on */}
            <AppDatePicker
              name="stay"
              mode="range"
              label="Stay"
              placeholder="Check-in – check-out"
              minDate={today}
              clearable
              control={control}
              errors={errors}
            />
            <Button type="submit" className="w-full">Book</Button>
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
