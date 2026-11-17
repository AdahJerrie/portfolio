import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { person } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${person.name} — ${person.role}`,
    template: `%s — ${person.name}`,
  },
  description: person.proof,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
