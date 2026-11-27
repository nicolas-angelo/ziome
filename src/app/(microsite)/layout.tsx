import "../globals.css";
import "./mint-theme.css";
import { SiteDocument, siteMetadata } from "../site-document";

export const metadata = siteMetadata;

export default function MicrositeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument theme="microsite">{children}</SiteDocument>;
}
