/* eslint-disable @typescript-eslint/no-explicit-any */
import z from "zod";

const genderValues = ["male", "female", "other"] as const;

const imageSchema = z.custom<File>(
  (file) => {
    return (
      file instanceof File &&
      file.size <= 10 * 1024 * 1024 &&
      file.type.startsWith("image/")
    );
  },
  {
    message: "Each file must be an image under 10MB",
  }
);

export const homeCodeSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

export type THomeCode = z.infer<typeof homeCodeSchema>;

export const basicFunctionSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  age: z.preprocess((val) => {
    const number = Number(val);
    return isNaN(number) ? undefined : number;
  }, z.number().int().positive("Age must be a positive integer")),
  gender: z.preprocess(
    (val) => (typeof val === "string" && val.trim() === "" ? undefined : val),
    z
      .string()
      .optional()
      .refine(
        (val): val is string => !!val && genderValues.includes(val as any),
        {
          message: "Gender is required",
        }
      )
  ),
  images: z
    .any()
    .transform((val) => (Array.isArray(val) ? val : []))
    .pipe(
      z
        .array(imageSchema)
        .min(1, "At least one image is required")
        .max(10, "You can upload up to 10 images")
    ),
  termsAndCondition: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

export type TBasicFunction = z.infer<typeof basicFunctionSchema>;

export const inputFieldExampleSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),

  age: z.preprocess((val) => {
    if (val === "" || val === undefined || val === null) return undefined;
    const num = Number(val);
    return isNaN(num) ? undefined : num;
  }, z.number({ message: "Age must be a number" }).int("Age must be an integer").positive("Age must be a positive integer")),
});

export type TInputFieldExample = z.infer<typeof inputFieldExampleSchema>;

const validCountries = ["us", "uk", "ca", "au"] as const;
const validRoles = ["developer", "designer", "manager", "analyst"] as const;
const validExperience = ["junior", "mid", "senior"] as const;
const validFrameworks = [
  "next",
  "remix",
  "nuxt",
  "sveltekit",
  "astro",
  "angular",
  "solid",
] as const;
const validSkills = [
  "react",
  "typescript",
  "node",
  "python",
  "go",
  "rust",
  "sql",
] as const;

export const selectItemExampleSchema = z.object({
  country: z
    .string({ message: "Country is required" })
    .min(1, "Country is required")
    .refine((val) => validCountries.includes(val as any), {
      message: "Invalid country",
    }),
  role: z
    .string({ message: "Role is required" })
    .min(1, "Role is required")
    .refine((val) => validRoles.includes(val as any), {
      message: "Invalid role",
    }),
  experience: z
    .string({ message: "Experience level is required" })
    .min(1, "Experience level is required")
    .refine((val) => validExperience.includes(val as any), {
      message: "Invalid experience level",
    }),
  framework: z
    .string({ message: "Framework is required" })
    .min(1, "Framework is required")
    .refine((val) => validFrameworks.includes(val as any), {
      message: "Invalid framework",
    }),
  skills: z
    .array(z.enum(validSkills))
    .min(1, "Select at least one skill")
    .max(5, "You can select up to 5 skills"),
});

export type TSelectItemExample = z.infer<typeof selectItemExampleSchema>;

export const checkboxExampleSchema = z.object({
  termsAndCondition: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
  privacy: z.boolean().refine((val) => val === true, {
    message: "You must accept the privacy policy",
  }),
  newsletter: z.boolean().optional(),
  notifications: z.boolean().optional(),
});

export type TCheckboxExample = z.infer<typeof checkboxExampleSchema>;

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

export const loginSchema = z.object({
  email: z.string().refine((val) => val.includes("@"), {
    message: "Invalid email address",
  }),

  password: z.string().min(6, "Password must be at least 6 characters"),

  rememberMe: z.boolean().optional(),
});

export type TLoginFormValue = z.infer<typeof loginSchema>;

const startOfToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

export const datePickerExampleSchema = z.object({
  birthDate: z
    .date({ message: "Date of birth is required" })
    .max(new Date(), "Date of birth can't be in the future"),
  appointment: z
    .date({ message: "Pick an appointment date" })
    .refine((date) => date >= startOfToday(), "Appointment must be in the future"),
  trip: z.object({
    dates: z.object(
      {
        from: z.date({ message: "Pick a start date" }),
        to: z.date({ message: "Pick an end date" }),
      },
      { message: "Pick your travel dates" }
    ),
  }),
});

export type TDatePickerExample = z.infer<typeof datePickerExampleSchema>;
