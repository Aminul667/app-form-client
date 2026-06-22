"use client";

import { AppForm } from "@/components/app-form/app-form";
import AppTextarea from "@/components/app-form/fields/app-textarea";
import AppRadioGroup from "@/components/app-form/fields/app-radio-group";
import AppSwitch from "@/components/app-form/fields/app-switch";
import AppCheckboxGroup from "@/components/app-form/fields/app-checkbox-group";
import { Button } from "@/components/ui/button";
import { moreFieldsSchema, TMoreFields } from "@/schema/example.schema";

const planOptions = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise" },
];

const interestOptions = [
  { value: "design", label: "Design" },
  { value: "development", label: "Development" },
  { value: "marketing", label: "Marketing" },
  { value: "sales", label: "Sales" },
];

const MoreFieldsExample = () => {
  const onSubmit = (data: TMoreFields) => {
    console.log(data);
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div className="bg-white shadow-xl ring-1 ring-slate-200 overflow-hidden p-10 rounded-2xl">
      <AppForm<TMoreFields>
        schema={moreFieldsSchema}
        onSubmit={onSubmit}
        defaultValues={{
          bio: "",
          plan: "",
          interests: [],
          marketingEmails: false,
        }}
        className="w-full space-y-6"
      >
        {({ register, control, formState: { errors } }) => (
          <>
            <AppTextarea
              name="bio"
              label="Bio *"
              placeholder="Tell us a little about yourself..."
              register={register}
              errors={errors}
              rows={4}
              containerClass="space-y-2"
              textareaClass="bg-white border-gray-500/30 focus:border-gray-700 focus:ring-gray-900/20"
              labelClass="text-sm font-medium"
            />
            <AppRadioGroup
              name="plan"
              control={control}
              label="Plan *"
              options={planOptions}
              errors={errors}
              containerClass="space-y-2"
              labelClass="text-sm font-medium"
              optionLabelClass="text-sm cursor-pointer"
            />
            <AppCheckboxGroup
              name="interests"
              control={control}
              label="Interests *"
              options={interestOptions}
              errors={errors}
              orientation="horizontal"
              containerClass="space-y-2"
              labelClass="text-sm font-medium"
              optionLabelClass="text-sm cursor-pointer"
            />
            <AppSwitch
              name="marketingEmails"
              control={control}
              label="Marketing emails"
              description="Receive product updates and offers."
              errors={errors}
              labelClass="text-sm font-medium cursor-pointer"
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

export default MoreFieldsExample;
