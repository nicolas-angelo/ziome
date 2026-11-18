import type { Metadata } from "next";
import { SiteHeader } from "./components/site-header";

export const metadata: Metadata = {
  title: "Zonos Labs — Intelligence with initiative",
  icons: { icon: "/zonos-logo.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/style.css?v=nav-2" />
      </head>
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
