"use client";

import { usePathname } from "next/navigation";
import { Navigation } from "site-navigation";
import { PageLink } from "./page-link";

export function SiteHeader() {
  return <Navigation pathname={usePathname()} Link={PageLink} />;
}
