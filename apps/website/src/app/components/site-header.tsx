"use client";

import { ZonosNavbar } from "@zonos/ui/components/zonos-navbar";
import { usePathname } from "next/navigation";
import { PageLink } from "./page-link";

export function SiteHeader() {
  return <ZonosNavbar pathname={usePathname()} Link={PageLink} />;
}
