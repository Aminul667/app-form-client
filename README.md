# app-form website

Documentation and live examples for [**app-form**](https://www.npmjs.com/package/app-form), a CLI that adds reusable, type-safe form components (React Hook Form + Zod + shadcn/ui) to your project.

- **Live site:** [app-form-client.vercel.app](https://app-form-client.vercel.app)
- **Package source:** [github.com/Aminul667/app-form](https://github.com/Aminul667/app-form)

Built with Next.js (App Router), React 19, Tailwind CSS v4 and shadcn/ui.

## Running locally

Requires Node.js 20.9 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
pnpm build   # production build
pnpm lint    # ESLint
```

## Pages

| Route                     | What it shows                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `/`                       | Landing page: live demo, how it works, component gallery                              |
| `/docs`                   | Introduction, plus `/docs/installation`, `/docs/cli` and `/docs/app-form`              |
| `/docs/components/<slug>` | One page per field: live preview, code, install commands, usage and props table       |
| `/docs/examples/<slug>`   | Larger example forms, each with a Preview tab and a Code tab                          |
| `/examples`               | Redirects to `/docs/examples/input-field` (old URL)                                    |
| `/tests`                  | Scratch page for trying out components during development (not linked in the nav)   |

Press **Ctrl K** (or **⌘K**, or `/`) on any page to search the docs.

## Project structure

```text
src/
├── app/
│   ├── page.tsx                 # Landing page
│   └── docs/                    # Docs layout (sidebar) and pages
├── components/
│   ├── app-form/                # Copy of the app-form templates (see below)
│   ├── ui/                      # shadcn/ui components
│   ├── docs/                    # Docs UI: header, sidebar, search, outline, props table,
│   │   │                        #   preview/code tabs, package-manager command tabs
│   │   └── demos/               # Live demo for each component page (<slug>.tsx)
│   ├── home/                    # Landing page pieces (hero demo, command pill)
│   └── Shared/
│       ├── Pages/Examples/      # Each example: <Name>.tsx (live) + <Name>Code.tsx (Code tab)
│       ├── CodeBlock/           # Syntax-highlighted code block with copy button
│       └── Footer/
├── lib/
│   ├── docs.ts                  # Docs content: navigation, component metadata, props tables
│   └── utils.ts                 # cn() helper used by the components
└── schema/example.schema.ts     # Zod schemas used by the examples
```

## Keeping in sync with the package

The site does **not** import the `app-form` npm package. It uses its own copy of the templates in `src/components/app-form/`, the same way a user's project would after running the CLI.

When the templates in the `app-form` repo change, copy them over so the examples show the current version:

```bash
# from a folder that contains both repos
cp -r app-form/template/components/app-form/. app-form-client/src/components/app-form/
diff -r app-form/template/components/app-form app-form-client/src/components/app-form && echo "in sync"
```

Also keep up to date by hand:

- **`src/lib/docs.ts`:** each component's shadcn/ui dependencies, props and defaults mirror `app-form/src/component-registry.ts` and the props declared in each field file. A new component needs an entry there and a demo in `src/components/docs/demos/` (registered in its `index.ts`).
- **Component demos:** the Code tab reads each demo file's source at build time, so preview and code can't drift apart.
- **Examples:** each example's source appears twice, in `<Name>.tsx` (rendered) and as a string in `<Name>Code.tsx` (displayed). Update both when changing an example.
