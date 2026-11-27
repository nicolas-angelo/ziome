import "../globals.css";
import "./midnight-theme.css";
import { SiteDocument, siteMetadata } from "../site-document";

export const metadata = siteMetadata;

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument theme="home">{children}</SiteDocument>;
}
