import CodeBlock from "../../CodeBlock/CodeBlock";

const homeCodeExample = `"use client";

import { z } from "zod";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import { Button } from "@/components/ui/button";

const fullNameSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

type TFullName = z.infer<typeof fullNameSchema>;

const SimpleForm = () => {
  const onSubmit = (data: TFullName) => {
    console.log(data);
  };

  return (
    <div className="max-w-xl m-auto">
      <AppForm<TFullName>
        schema={fullNameSchema}
        onSubmit={onSubmit}
        defaultValues={{ firstName: "", lastName: "" }}
        className="px-6 pb-6 space-y-4"
      >
        {({ register, formState: { errors } }) => (
          <>
            <AppInputField
              name="firstName"
              label="First name"
              register={register}
              errors={errors}
            />
            <AppInputField
              name="lastName"
              label="Last name"
              register={register}
              errors={errors}
            />
            <Button type="submit" className="w-full">
              Submit
            </Button>
          </>
        )}
      </AppForm>
    </div>
  );
};

export default SimpleForm;`;

const CodeExample = () => {
  return (
    <section id="examples" className="bg-slate-50 border-y border-slate-200">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
            Simple and Powerful
          </h2>
          <p className="text-lg text-slate-600">
            Define your schema with Zod, generate type-safe forms in seconds.
          </p>
        </div>

        <CodeBlock language="tsx" code={homeCodeExample} />
      </div>
    </section>
  );
};

export default CodeExample;
