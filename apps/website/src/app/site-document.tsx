import { siteBrand } from "@zonos/site-content/brand";
import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Suspense } from "react";
import { socialImage } from "@/lib/social-image";
// import { FloatingMenu } from "./components/floating-menu";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const ioskeleyMono = localFont({
  src: [
    { path: "../../../../packages/ui/src/fonts/ioskeley/IoskeleyMono-Regular.ttf", weight: "400" },
    { path: "../../../../packages/ui/src/fonts/ioskeley/IoskeleyMono-Medium.ttf", weight: "500" },
    { path: "../../../../packages/ui/src/fonts/ioskeley/IoskeleyMono-SemiBold.ttf", weight: "600" },
    { path: "../../../../packages/ui/src/fonts/ioskeley/IoskeleyMono-Bold.ttf", weight: "700" },
  ],
  variable: "--font-ioskeley-mono",
  display: "swap",
});

export const siteMetadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://zonos-ai.vercel.app",
  ),
  title: `${siteBrand.name} - Open, AI Native Tools`,
  description:
    `Proactive by nature, durable by design, and yours to extend. Run ${siteBrand.name} anywhere and everywhere.`,
  openGraph: {
    title: `${siteBrand.name} - Open, AI Native Tools`,
    description:
      `Proactive by nature, durable by design, and yours to extend. Run ${siteBrand.name} anywhere and everywhere.`,
    siteName: siteBrand.name,
    images: [socialImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage],
    title: `${siteBrand.name} - Open, AI Native Tools`,
    description:
      `Proactive by nature, durable by design, and yours to extend. Run ${siteBrand.name} anywhere and everywhere.`,
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico?v=2",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
};

export function SiteDocument({
  children,
  theme,
}: Readonly<{ children: React.ReactNode; theme: "home" | "microsite" }>) {
  return (
    <html
      lang="en"
      data-site-theme={theme}
      data-colorway={theme === "home" ? "midnight" : "mint"}
      className={`dark ${geist.variable} ${jetbrainsMono.variable} ${theme === "home" ? ioskeleyMono.variable : ""}`}
    >
      <body>
        <Suspense fallback={null}>
          <SiteHeader />
        </Suspense>
        {children}
        <SiteFooter />
        {/* <FloatingMenu /> */}
      </body>
    </html>
  );
}
