import { redirect } from "next/navigation";

// Old URL: examples now live under /docs/examples
export default function ExamplesPage() {
  redirect("/docs/examples/input-field");
}
