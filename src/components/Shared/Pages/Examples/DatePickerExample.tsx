"use client";

import { AppForm } from "@/components/app-form/app-form";
import AppDatePicker from "@/components/app-form/fields/app-date-picker";
import { Button } from "@/components/ui/button";
import {
  datePickerExampleSchema,
  TDatePickerExample,
} from "@/schema/example.schema";

const DatePickerExample = () => {
  const today = new Date();
  const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

  const onSubmit = (data: TDatePickerExample) => {
    console.log(data);
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div className="bg-white shadow-xl ring-1 ring-slate-200 overflow-hidden p-10 rounded-2xl">
      <AppForm<TDatePickerExample>
        schema={datePickerExampleSchema}
        onSubmit={onSubmit}
        className="w-full space-y-4"
      >
        {({ control, formState: { errors } }) => (
          <>
            {/* Date of birth: past dates only, month and year dropdowns */}
            <AppDatePicker
              name="birthDate"
              control={control}
              label="Date of birth *"
              placeholder="Select your date of birth"
              errors={errors}
              maxDate={today}
              captionLayout="dropdown"
              labelClass="text-sm font-medium mb-2"
              triggerClass="border-gray-500/30"
            />
            {/* Future weekdays only, with a Clear button */}
            <AppDatePicker
              name="appointment"
              control={control}
              label="Appointment * (weekdays only)"
              placeholder="Select a date"
              errors={errors}
              minDate={today}
              disabledDates={isWeekend}
              clearable
              labelClass="text-sm font-medium mb-2"
              triggerClass="border-gray-500/30"
            />
            {/* Range stored as { from, to } under a nested name */}
            <AppDatePicker
              name="trip.dates"
              control={control}
              mode="range"
              label="Travel dates *"
              placeholder="Select your travel dates"
              errors={errors}
              minDate={today}
              clearable
              labelClass="text-sm font-medium mb-2"
              triggerClass="border-gray-500/30"
            />
            <Button type="submit" className="w-full cursor-pointer">
              Submit
            </Button>
          </>
        )}
      </AppForm>
    </div>
  );
};

export default DatePickerExample;
