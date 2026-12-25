// Content for the docs site: navigation, component metadata and props tables.
// Keep in step with app-form's component-registry.ts and app-form.types.ts.

export type PropDoc = {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
};

export type ComponentDoc = {
  slug: string;
  /** Name passed to `npx app-form add` */
  registryName: string;
  title: string;
  /** Imported component name */
  component: string;
  description: string;
  /** shadcn/ui components it needs */
  shadcn: string[];
  /** Extra npm packages it needs (besides the peer dependencies) */
  external?: string[];
  /** Type of the value stored in the form */
  value: string;
  /** Short JSX usage snippet */
  usage: string;
  /** Extra notes shown under Usage */
  notes?: string[];
  props: PropDoc[];
};

/* ---------------------------------- */
/* Shared props                        */
/* ---------------------------------- */

const name: PropDoc = {
  name: "name",
  type: "Path<T>",
  required: true,
  description: "Field name in your schema. Dot paths like `trip.dates` work.",
};
const control: PropDoc = {
  name: "control",
  type: "Control<T>",
  required: true,
  description: "`control` from the AppForm render function.",
};
const register: PropDoc = {
  name: "register",
  type: "UseFormRegister<T>",
  required: true,
  description: "`register` from the AppForm render function.",
};
const errors = (required = false): PropDoc => ({
  name: "errors",
  type: "FieldErrors<T>",
  required,
  description: "`formState.errors`, so the field can show its validation message.",
});
const label: PropDoc = { name: "label", type: "string", description: "Label shown above the field." };
const placeholder = (def?: string): PropDoc => ({
  name: "placeholder",
  type: "string",
  default: def,
  description: "Text shown when the field is empty.",
});
const options = (what = "options"): PropDoc => ({
  name: "options",
  type: "Option<TValue>[]",
  required: true,
  description: `The ${what} to choose from, as \`{ label, value }\` objects.`,
});
const parseValue: PropDoc = {
  name: "parseValue",
  type: "(val: string) => TValue",
  default: "identity",
  description: "Convert the selected string back to your value type, e.g. `Number`.",
};
const isDisabled: PropDoc = {
  name: "isDisabled",
  type: "boolean",
  default: "false",
  description: "Disable the field.",
};
const cls = (prop: string, what: string, def?: string): PropDoc => ({
  name: prop,
  type: "string",
  default: def,
  description: `Classes for ${what}.`,
});
const searchProps: PropDoc[] = [
  { name: "searchPlaceholder", type: "string", default: '"Search..."', description: "Placeholder of the search box." },
  { name: "emptyText", type: "string", default: '"No results found."', description: "Shown when the search matches nothing." },
];

/* ---------------------------------- */
/* Components                          */
/* ---------------------------------- */

export const componentDocs: ComponentDoc[] = [
  {
    slug: "input-field",
    registryName: "app-input-field",
    title: "Input Field",
    component: "AppInputField",
    description: "Text, email, password or number input with a label and error message.",
    shadcn: ["input", "label"],
    value: "string (number with type=\"number\")",
    usage: `<AppInputField
  name="email"
  type="email"
  label="Email"
  placeholder="you@example.com"
  register={register}
  errors={errors}
/>`,
    notes: [
      "Uses `register`, not `control`: it's an uncontrolled native input.",
      "With `type=\"number\"` the form stores a number, or `NaN` when the input is empty. Validate it with `z.number({ message: \"...\" })` so the empty case gets your message too.",
    ],
    props: [
      name,
      register,
      errors(true),
      label,
      placeholder(),
      { name: "type", type: "string", default: '"text"', description: "The input's `type` attribute." },
      isDisabled,
      cls("containerClass", "the wrapper"),
      cls("labelClass", "the label"),
      cls("inputClass", "the input"),
    ],
  },
  {
    slug: "password-field",
    registryName: "app-password-field",
    title: "Password Field",
    component: "AppPasswordField",
    description: "Password input with a show/hide button and an optional checklist that ticks off as you type.",
    shadcn: ["input", "label"],
    external: ["lucide-react"],
    value: "string",
    usage: `<AppPasswordField
  name="password"
  label="Password"
  control={control}
  errors={errors}
/>`,
    notes: [
      "On sign-up and change-password forms, set `autoComplete=\"new-password\"` so password managers suggest a new password instead of filling the old one.",
      "`requirements` only displays the rules. Enforce them in your schema too; the demo's Code tab shows one list driving both.",
    ],
    props: [
      name,
      control,
      errors(),
      label,
      placeholder(),
      { name: "autoComplete", type: '"current-password" | "new-password" | "off"', default: '"current-password"', description: "Tells password managers whether to fill or suggest a password." },
      { name: "requirements", type: "PasswordRequirement[]", description: "Checklist under the field, as `{ label, test }` objects. `test` gets the password and returns `true` when the rule is met." },
      isDisabled,
      cls("containerClass", "the wrapper"),
      cls("labelClass", "the label"),
      cls("inputClass", "the input"),
      cls("requirementsClass", "the checklist"),
    ],
  },
  {
    slug: "textarea",
    registryName: "app-textarea",
    title: "Textarea",
    component: "AppTextarea",
    description: "Multi-line text input for messages, bios and notes.",
    shadcn: ["textarea", "label"],
    value: "string",
    usage: `<AppTextarea
  name="bio"
  label="Bio"
  rows={4}
  register={register}
  errors={errors}
/>`,
    props: [
      name,
      register,
      errors(true),
      label,
      placeholder(),
      { name: "rows", type: "number", default: "4", description: "Visible number of text lines." },
      isDisabled,
      cls("containerClass", "the wrapper"),
      cls("labelClass", "the label"),
      cls("textareaClass", "the textarea"),
    ],
  },
  {
    slug: "checkbox",
    registryName: "app-checkbox",
    title: "Checkbox",
    component: "AppCheckbox",
    description: "A single checkbox, e.g. accepting terms or opting in.",
    shadcn: ["checkbox", "label"],
    value: "boolean",
    usage: `<AppCheckbox
  name="terms"
  label="I agree to the terms and conditions"
  control={control}
  errors={errors}
/>`,
    notes: ["To require it to be ticked, use `z.boolean().refine((v) => v, \"...\")`."],
    props: [
      name,
      control,
      errors(),
      { name: "label", type: "string", required: true, description: "Text next to the checkbox." },
      { name: "icon", type: "ReactNode", description: "Optional icon shown before the label." },
      isDisabled,
      cls("containerClass", "the wrapper"),
      cls("labelClass", "the label"),
      cls("checkboxClass", "the checkbox"),
    ],
  },
  {
    slug: "checkbox-group",
    registryName: "app-checkbox-group",
    title: "Checkbox Group",
    component: "AppCheckboxGroup",
    description: "Pick several options from a list of checkboxes.",
    shadcn: ["checkbox", "label"],
    value: "TValue[]",
    usage: `<AppCheckboxGroup
  name="interests"
  label="Interests"
  options={[
    { label: "Design", value: "design" },
    { label: "Engineering", value: "engineering" },
  ]}
  control={control}
  errors={errors}
/>`,
    props: [
      name,
      control,
      errors(),
      label,
      options(),
      { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Stack the options or lay them out in a row." },
      isDisabled,
      cls("containerClass", "the wrapper", '"space-y-2"'),
      cls("labelClass", "the group label"),
      cls("groupClass", "the options container"),
      cls("itemClass", "each option row"),
      cls("optionLabelClass", "each option's label"),
      cls("checkboxClass", "each checkbox"),
    ],
  },
  {
    slug: "switch",
    registryName: "app-switch",
    title: "Switch",
    component: "AppSwitch",
    description: "An on/off toggle with an optional description.",
    shadcn: ["switch", "label"],
    value: "boolean",
    usage: `<AppSwitch
  name="newsletter"
  label="Newsletter"
  description="Get product updates once a month."
  control={control}
  errors={errors}
/>`,
    props: [
      name,
      control,
      errors(),
      { name: "label", type: "string", required: true, description: "Text next to the switch." },
      { name: "description", type: "string", description: "Smaller helper text under the label." },
      isDisabled,
      cls("containerClass", "the wrapper"),
      cls("labelClass", "the label"),
      cls("descriptionClass", "the description"),
      cls("switchClass", "the switch"),
    ],
  },
  {
    slug: "radio-group",
    registryName: "app-radio-group",
    title: "Radio Group",
    component: "AppRadioGroup",
    description: "Pick exactly one option from a short list.",
    shadcn: ["radio-group", "label"],
    value: "TValue",
    usage: `<AppRadioGroup
  name="plan"
  label="Plan"
  options={[
    { label: "Free", value: "free" },
    { label: "Pro", value: "pro" },
  ]}
  control={control}
  errors={errors}
/>`,
    props: [
      name,
      control,
      errors(),
      label,
      options(),
      parseValue,
      { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Stack the options or lay them out in a row." },
      isDisabled,
      cls("containerClass", "the wrapper", '"space-y-2"'),
      cls("labelClass", "the group label"),
      cls("groupClass", "the radio group"),
      cls("itemClass", "each option row"),
      cls("optionLabelClass", "each option's label"),
    ],
  },
  {
    slug: "select",
    registryName: "app-select-item",
    title: "Select",
    component: "AppSelectItem",
    description: "A dropdown for picking one option from a list.",
    shadcn: ["select", "label"],
    value: "TValue",
    usage: `<AppSelectItem
  name="country"
  label="Country"
  placeholder="Select a country"
  options={[
    { label: "United States", value: "us" },
    { label: "Canada", value: "ca" },
  ]}
  control={control}
  errors={errors}
/>`,
    notes: ["For number values, pass `parseValue={Number}` so the form stores a number instead of a string."],
    props: [
      name,
      control,
      errors(),
      label,
      placeholder('"Select an option"'),
      options(),
      parseValue,
      isDisabled,
      cls("containerClass", "the wrapper", '"space-y-2"'),
      cls("labelClass", "the label"),
      cls("triggerClass", "the trigger button", '"w-full"'),
      cls("contentClass", "the dropdown"),
      cls("itemClass", "each option"),
    ],
  },
  {
    slug: "combobox",
    registryName: "app-combobox",
    title: "Combobox",
    component: "AppCombobox",
    description: "A searchable select for long lists of options.",
    shadcn: ["popover", "command", "label"],
    external: ["lucide-react"],
    value: "TValue",
    usage: `<AppCombobox
  name="framework"
  label="Framework"
  placeholder="Select a framework"
  searchPlaceholder="Search frameworks..."
  options={frameworks}
  control={control}
  errors={errors}
/>`,
    props: [
      name,
      control,
      errors(),
      label,
      placeholder('"Select an option"'),
      options(),
      ...searchProps,
      parseValue,
      { name: "clearable", type: "boolean", default: "false", description: "Picking the selected option again clears the field." },
      isDisabled,
      cls("containerClass", "the wrapper", '"space-y-2"'),
      cls("labelClass", "the label"),
      cls("triggerClass", "the trigger button"),
      cls("contentClass", "the dropdown"),
      cls("itemClass", "each option"),
    ],
  },
  {
    slug: "multi-select",
    registryName: "app-multi-select",
    title: "Multi-Select",
    component: "AppMultiSelect",
    description: "A searchable list where several options can be picked, shown as removable chips.",
    shadcn: ["popover", "command", "label"],
    external: ["lucide-react"],
    value: "TValue[]",
    usage: `<AppMultiSelect
  name="skills"
  label="Skills"
  placeholder="Select your skills"
  options={skills}
  maxSelected={3}
  control={control}
  errors={errors}
/>`,
    props: [
      name,
      control,
      errors(),
      label,
      placeholder('"Select options"'),
      options(),
      ...searchProps,
      parseValue,
      { name: "maxSelected", type: "number", description: "Cap how many options can be picked." },
      isDisabled,
      cls("containerClass", "the wrapper", '"space-y-2"'),
      cls("labelClass", "the label"),
      cls("triggerClass", "the box that opens the list"),
      cls("contentClass", "the dropdown"),
      cls("itemClass", "each option"),
      cls("chipClass", "each selected chip"),
    ],
  },
  {
    slug: "date-picker",
    registryName: "app-date-picker",
    title: "Date Picker",
    component: "AppDatePicker",
    description: "Pick a date or a date range from a calendar, with min/max dates and a year dropdown.",
    shadcn: ["popover", "calendar", "label"],
    external: ["lucide-react"],
    value: "Date, or { from, to } in range mode",
    usage: `<AppDatePicker
  name="birthDate"
  label="Date of birth"
  maxDate={new Date()}
  captionLayout="dropdown"
  control={control}
  errors={errors}
/>`,
    notes: [
      "The form gets real `Date` objects, so validate with `z.date()`. Default values can also be ISO strings or timestamps.",
      "In range mode the form value only changes once both ends are picked. Closing the calendar part-way keeps the previous value.",
    ],
    props: [
      name,
      control,
      errors(),
      label,
      placeholder('"Pick a date"'),
      { name: "mode", type: '"single" | "range"', default: '"single"', description: "One date, or a `{ from, to }` range." },
      { name: "minDate", type: "Date", description: "Earliest date that can be picked." },
      { name: "maxDate", type: "Date", description: "Latest date that can be picked." },
      { name: "disabledDates", type: "(date: Date) => boolean", description: "Return `true` to disable a date, e.g. weekends." },
      { name: "captionLayout", type: '"label" | "dropdown"', default: '"label"', description: '`"dropdown"` adds month and year selects, handy for birth dates.' },
      { name: "numberOfMonths", type: "number", default: "1 (2 in range mode)", description: "Months shown side by side." },
      { name: "formatDate", type: "(date: Date) => string", default: "browser locale", description: "How the picked date is shown in the field." },
      { name: "clearable", type: "boolean", default: "false", description: "Show a Clear button in the calendar." },
      isDisabled,
      cls("containerClass", "the wrapper", '"space-y-2"'),
      cls("labelClass", "the label"),
      cls("triggerClass", "the trigger button"),
      cls("contentClass", "the popover"),
      cls("calendarClass", "the calendar"),
    ],
  },
  {
    slug: "file-uploader",
    registryName: "app-file-uploader",
    title: "File Uploader",
    component: "AppFileUploader",
    description: "Drag-and-drop file or image upload with previews, size limits and reordering.",
    shadcn: ["label"],
    external: ["lucide-react"],
    value: "File[]",
    usage: `<AppFileUploader
  name="photos"
  label="Photos"
  maxImages={4}
  maxFileSizeMB={5}
  control={control}
  errors={errors}
/>`,
    notes: [
      "Files over the size limit or of the wrong type are listed as rejected and never reach the form.",
      "Drag the previews to reorder them.",
    ],
    props: [
      name,
      control,
      errors(),
      { name: "label", type: "string", default: '"Upload Images"', description: "Label shown above the upload zone." },
      { name: "maxImages", type: "number", default: "10", description: "Maximum number of files." },
      { name: "maxFileSizeMB", type: "number", default: "10", description: "Maximum size of each file, in MB." },
      { name: "accept", type: "string", default: '"image/*"', description: 'Accepted types, like the input\'s `accept` attribute (e.g. `"application/pdf"`). Also enforced for drag-and-drop.' },
      { name: "uploadZoneInner", type: "ReactNode | (ctx) => ReactNode", description: "Replace the upload zone's content. The function gets `{ maxFiles, remaining, maxFileSizeMB, isDragging }`." },
      cls("containerClass", "the wrapper"),
      cls("labelClass", "the label"),
    ],
  },
  {
    slug: "input-field-array",
    registryName: "app-input-field-array",
    title: "Input Field Array",
    component: "AppInputFieldArray",
    description: "A growing list of inputs with add and remove buttons, e.g. tags or phone numbers.",
    shadcn: ["input", "label", "button"],
    external: ["lucide-react"],
    value: "string[] (number[] with type=\"number\")",
    usage: `<AppInputFieldArray
  name="tags"
  label="Tags"
  placeholder="Enter a tag"
  addButtonText="Add tag"
  control={control}
  errors={errors}
/>`,
    notes: ['Give it a starting value in `defaultValues`, e.g. `{ tags: [""] }`.'],
    props: [
      name,
      control,
      errors(),
      label,
      placeholder(),
      { name: "type", type: "string", default: '"text"', description: '`"number"` stores numbers instead of strings.' },
      { name: "minFields", type: "number", default: "1", description: "Rows that can't be removed." },
      { name: "addButtonText", type: "string", default: '"Add"', description: "Text of the add button." },
      { name: "isDisabled", type: "boolean", default: "false", description: "Disable every input and the add/remove buttons." },
      cls("containerClass", "the wrapper"),
      cls("labelClass", "the label"),
      cls("inputClass", "each input"),
      cls("addButtonClass", "the add button"),
    ],
  },
];

export const getComponentDoc = (slug: string) =>
  componentDocs.find((c) => c.slug === slug);

/* ---------------------------------- */
/* Examples                            */
/* ---------------------------------- */

export const exampleDocs = [
  { slug: "input-field", title: "Input fields", description: "Text, email and number inputs with validation." },
  { slug: "select", title: "Select fields", description: "Select, searchable combobox and multi-select." },
  { slug: "checkbox", title: "Checkboxes", description: "Single checkboxes with custom icons." },
  { slug: "more-fields", title: "Textarea, radio & switch", description: "Textarea, radio group, checkbox group and switch." },
  { slug: "date-picker", title: "Date picker", description: "Date of birth, weekdays only, and a date range." },
  { slug: "input-field-array", title: "Field array", description: "Dynamic lists of text and number inputs." },
  { slug: "basic-form", title: "Plain HTML form", description: "AppForm with plain inputs, no UI library." },
  { slug: "basic-functions", title: "Form methods", description: "setValue, getValues, reset and trigger." },
  { slug: "watch", title: "Watching values", description: "React to field values as they change with watch." },
] as const;

/* ---------------------------------- */
/* Navigation                          */
/* ---------------------------------- */

export type NavItem = { title: string; href: string; description?: string };
export type NavGroup = { title: string; items: NavItem[] };

export const docsNav: NavGroup[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs", description: "What app-form is and how it works" },
      { title: "Installation", href: "/docs/installation", description: "Set up a project in a few commands" },
      { title: "CLI", href: "/docs/cli", description: "init, add, list and --overwrite" },
      { title: "AppForm", href: "/docs/app-form", description: "The form wrapper and its props" },
    ],
  },
  {
    title: "Components",
    items: componentDocs.map((c) => ({
      title: c.title,
      href: `/docs/components/${c.slug}`,
      description: c.description,
    })),
  },
  {
    title: "Examples",
    items: exampleDocs.map((e) => ({
      title: e.title,
      href: `/docs/examples/${e.slug}`,
      description: e.description,
    })),
  },
];

/** Every docs page in reading order, for previous/next links. */
export const docsPages: NavItem[] = docsNav.flatMap((g) => g.items);

/** Union of every component's shadcn dependencies, for `init`. */
export const allShadcnComponents = [
  ...new Set(componentDocs.flatMap((c) => c.shadcn)),
].sort((a, b) => (a === "label" ? -1 : b === "label" ? 1 : 0));

export const GITHUB_URL = "https://github.com/Aminul667/app-form";
export const NPM_URL = "https://www.npmjs.com/package/app-form";
