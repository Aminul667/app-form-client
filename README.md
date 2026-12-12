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

| Route       | What it shows                                                                    |
| ----------- | -------------------------------------------------------------------------------- |
| `/`         | Landing page: overview, code sample, features and installation steps             |
| `/examples` | Live examples of every field, each with a Preview tab and a Code tab             |
| `/tests`    | Scratch page for trying out components during development (not linked in the nav) |

## Project structure

```text
src/
├── app/                         # Routes (/, /examples, /tests)
├── components/
│   ├── app-form/                # Copy of the app-form templates (see below)
│   ├── ui/                      # shadcn/ui components
│   └── Shared/
│       ├── Pages/Home/          # Landing page sections
│       ├── Pages/Examples/      # Each example: <Name>.tsx (live) + <Name>Code.tsx (shown in the Code tab)
│       └── CodeBlock/           # Syntax-highlighted code block with copy button
├── lib/utils.ts                 # cn() helper used by the components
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

Two other things to keep up to date by hand:

- **Code tab:** each example's source appears twice, in `<Name>.tsx` (rendered) and as a string in `<Name>Code.tsx` (displayed). Update both when changing an example.
- **Installation section** (`src/components/Shared/Pages/Home/Installation.tsx`): the component list and the full shadcn/ui command mirror `app-form/src/component-registry.ts`.
