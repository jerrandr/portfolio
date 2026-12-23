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
  applicationName: site.name,
  authors: [{ name: site.name, url: "https://github.com/jerrandr" }],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
