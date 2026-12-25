import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CodeBlock from "@/components/Shared/CodeBlock/CodeBlock";
import CommandTabs from "@/components/docs/command-tabs";
import { demos } from "@/components/docs/demos";
import DocPage, { Callout, H2 } from "@/components/docs/doc-page";
import InlineMarkdown from "@/components/docs/inline-markdown";
import PreviewTabs from "@/components/docs/preview-tabs";
import PropsTable from "@/components/docs/props-table";
import { componentDocs, getComponentDoc, GITHUB_URL } from "@/lib/docs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return componentDocs.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getComponentDoc((await params).slug);
  return doc ? { title: doc.title, description: doc.description } : {};
}

export default async function ComponentPage({ params }: Props) {
  const { slug } = await params;
  const doc = getComponentDoc(slug);
  const Demo = demos[slug];
  if (!doc || !Demo) notFound();

  // The Code tab shows the demo's real source, so it can't drift
  const source = await fs.readFile(
    path.join(process.cwd(), "src/components/docs/demos", `${slug}.tsx`),
    "utf8"
  );
  // Registry names match the template file names
  const fileName = doc.registryName;

  return (
    <DocPage
      href={`/docs/components/${slug}`}
      eyebrow="Components"
      title={doc.title}
      description={doc.description}
      toc={[
        { id: "installation", title: "Installation" },
        { id: "usage", title: "Usage" },
        { id: "props", title: "Props" },
      ]}
      actions={
        <>
          <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-600">
            Value: <code className="ml-1 font-mono text-zinc-900">{doc.value}</code>
          </span>
          <a
            href={`${GITHUB_URL}/blob/main/template/components/app-form/fields/${fileName}.tsx`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-zinc-200 px-2.5 py-1 text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950"
          >
            View source ↗
          </a>
        </>
      }
    >
      <PreviewTabs
        preview={<Demo />}
        code={<CodeBlock language="tsx" title={`${slug}-demo.tsx`} code={source} maxHeight />}
      />

      <H2 id="installation">Installation</H2>
      <p>Copy the component into your project:</p>
      <CommandTabs command={`npx app-form@latest add ${doc.registryName}`} />
      <p>Then add the shadcn/ui components it uses:</p>
      <CommandTabs command={`npx shadcn@latest add ${doc.shadcn.join(" ")}`} />
      {doc.external && (
        <p>
          It also uses{" "}
          {doc.external.map((e, i) => (
            <span key={e}>
              {i > 0 && ", "}
              <code>{e}</code>
            </span>
          ))}
          , one of the{" "}
          <Link href="/docs/installation">peer dependencies</Link>.
        </p>
      )}

      <H2 id="usage">Usage</H2>
      <CodeBlock
        language="tsx"
        code={`import ${doc.component} from "@/components/app-form/fields/${fileName}";`}
      />
      <p>
        Render it inside <Link href="/docs/app-form">AppForm</Link>, passing the
        form helpers from its render function:
      </p>
      <CodeBlock language="tsx" code={doc.usage} />
      {doc.notes && (
        <Callout title="Good to know">
          {doc.notes.map((n) => (
            <p key={n}>
              <InlineMarkdown text={n} />
            </p>
          ))}
        </Callout>
      )}

      <H2 id="props">Props</H2>
      <p>
        <code>T</code> is your form&apos;s values type, inferred from the
        schema you pass to AppForm.
      </p>
      <PropsTable props={doc.props} />
    </DocPage>
  );
}
