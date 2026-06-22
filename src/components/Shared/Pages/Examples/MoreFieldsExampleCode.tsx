import CodeBlock from "../../CodeBlock/CodeBlock";

const zodMoreFieldsSchema = `
import z from "zod";

const planValues = ["free", "pro", "enterprise"] as const;
const interestValues = ["design", "development", "marketing", "sales"] as const;

export const moreFieldsSchema = z.object({
  bio: z
    .string()
    .min(10, "Bio must be at least 10 characters")
    .max(300, "Bio must be 300 characters or less"),
  plan: z
    .string({ message: "Please select a plan" })
    .min(1, "Please select a plan")
    .refine((val) => planValues.includes(val as any), {
      message: "Invalid plan",
    }),
  interests: z
    .array(z.enum(interestValues))
    .min(1, "Select at least one interest"),
  marketingEmails: z.boolean(),
});

export type TMoreFields = z.infer<typeof moreFieldsSchema>;
`;

const moreFieldsComponent = `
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
          />
          <AppRadioGroup
            name="plan"
            control={control}
            label="Plan *"
            options={planOptions}
            errors={errors}
          />
          <AppCheckboxGroup
            name="interests"
            control={control}
            label="Interests *"
            options={interestOptions}
            errors={errors}
            orientation="horizontal"
          />
          <AppSwitch
            name="marketingEmails"
            control={control}
            label="Marketing emails"
            description="Receive product updates and offers."
            errors={errors}
          />
          <Button type="submit" className="w-full cursor-pointer">
            Submit
          </Button>
        </>
      )}
    </AppForm>
  );
};

export default MoreFieldsExample;
`;

const MoreFieldsExampleCode = () => {
  return (
    <>
      <div>
        <p>zod schema</p>
        <CodeBlock language="ts" code={zodMoreFieldsSchema} />
      </div>
      <div>
        <p>Component (Textarea, Radio Group, Checkbox Group, Switch)</p>
        <CodeBlock language="tsx" code={moreFieldsComponent} />
      </div>
    </>
  );
};

export default MoreFieldsExampleCode;
