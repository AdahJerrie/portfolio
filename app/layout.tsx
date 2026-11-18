import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import { copy, person } from "@/content/site";
import "./globals.css";

const fontHref =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;500;600&family=Playfair+Display:wght@500&family=Pinyon+Script&family=Poppins:wght@300;400;600&display=swap";

export const metadata: Metadata = {
  title: {
    default: `${person.name} — ${person.role}`,
    template: `%s — ${person.name}`,
  },
  description: copy.seoDescription,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#272727",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={fontHref} rel="stylesheet" />
      </head>
      <body>
        <Preloader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
