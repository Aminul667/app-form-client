import DocsNav from "@/components/docs/docs-nav";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-screen-2xl gap-10 px-4 sm:px-6">
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-8 pr-2">
          <DocsNav />
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
