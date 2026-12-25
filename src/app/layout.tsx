import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/docs/site-header";
import Footer from "@/components/Shared/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://app-form-client.vercel.app"),
  title: {
    default: "app-form: type-safe form fields for React Hook Form and shadcn/ui",
    template: "%s · app-form",
  },
  description:
    "A CLI that copies type-safe form fields into your project: inputs, selects, date pickers, file uploads and more, built on React Hook Form, Zod and shadcn/ui.",
};

/** Latest published version, refreshed hourly. */
const getVersion = async () => {
  try {
    const res = await fetch("https://registry.npmjs.org/app-form/latest", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return undefined;
    const data: { version?: string } = await res.json();
    return data.version;
  } catch {
    return undefined;
  }
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const version = await getVersion();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white font-sans text-zinc-900 antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-200 focus:rounded-md focus:bg-zinc-950 focus:px-3 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader version={version} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
