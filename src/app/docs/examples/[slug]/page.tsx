import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComponentType } from "react";
import DocPage from "@/components/docs/doc-page";
import PreviewTabs from "@/components/docs/preview-tabs";
import BasicFunction from "@/components/Shared/Pages/Examples/BasicFunction";
import BasicFunctionCode from "@/components/Shared/Pages/Examples/BasicFunctionCode";
import CheckboxExample from "@/components/Shared/Pages/Examples/CheckboxExample";
import CheckboxExampleCode from "@/components/Shared/Pages/Examples/CheckboxExampleCode";
import DatePickerExample from "@/components/Shared/Pages/Examples/DatePickerExample";
import DatePickerExampleCode from "@/components/Shared/Pages/Examples/DatePickerExampleCode";
import InputFieldArrayExample from "@/components/Shared/Pages/Examples/InputFieldArrayExample";
import InputFieldArrayExampleCode from "@/components/Shared/Pages/Examples/InputFieldArrayExampleCode";
import InputFieldExample from "@/components/Shared/Pages/Examples/InputFieldExample";
import InputFieldExampleCode from "@/components/Shared/Pages/Examples/InputFieldExampleCode";
import LoginExample from "@/components/Shared/Pages/Examples/LoginExample";
import LoginExampleCode from "@/components/Shared/Pages/Examples/LoginExampleCode";
import MoreFieldsExample from "@/components/Shared/Pages/Examples/MoreFieldsExample";
import MoreFieldsExampleCode from "@/components/Shared/Pages/Examples/MoreFieldsExampleCode";
import SelectItemExample from "@/components/Shared/Pages/Examples/SelectItemExample";
import SelectItemExampleCode from "@/components/Shared/Pages/Examples/SelectItemExampleCode";
import WatchFunction from "@/components/Shared/Pages/Examples/WatchFunction";
import WatchFunctionCode from "@/components/Shared/Pages/Examples/WatchFunctionCode";
import { exampleDocs } from "@/lib/docs";

const examples: Record<string, [ComponentType, ComponentType]> = {
  "input-field": [InputFieldExample, InputFieldExampleCode],
  select: [SelectItemExample, SelectItemExampleCode],
  checkbox: [CheckboxExample, CheckboxExampleCode],
  "more-fields": [MoreFieldsExample, MoreFieldsExampleCode],
  "date-picker": [DatePickerExample, DatePickerExampleCode],
  "input-field-array": [InputFieldArrayExample, InputFieldArrayExampleCode],
  "basic-form": [LoginExample, LoginExampleCode],
  "basic-functions": [BasicFunction, BasicFunctionCode],
  watch: [WatchFunction, WatchFunctionCode],
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return exampleDocs.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = exampleDocs.find((e) => e.slug === slug);
  return doc ? { title: `${doc.title} example`, description: doc.description } : {};
}

export default async function ExamplePage({ params }: Props) {
  const { slug } = await params;
  const doc = exampleDocs.find((e) => e.slug === slug);
  const entry = examples[slug];
  if (!doc || !entry) notFound();
  const [Preview, Code] = entry;

  return (
    <DocPage
      href={`/docs/examples/${slug}`}
      eyebrow="Examples"
      title={doc.title}
      description={doc.description}
    >
      <PreviewTabs
        preview={<Preview />}
        code={<Code />}
        canvasClass="px-3 py-6 sm:px-8 sm:py-8"
      />
    </DocPage>
  );
}
