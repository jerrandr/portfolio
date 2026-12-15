import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/montserrat/wght-italic.css";
import "@fontsource-variable/open-sans";
import "@fontsource-variable/raleway";
import "@fontsource-variable/nunito";
import "./globals.css";
import { site } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
