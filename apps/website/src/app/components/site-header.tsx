"use client";

import { usePathname } from "next/navigation";
import { ZonosNavbar } from "@zonos/ui/components/zonos-navbar";
import { ZonosIcon } from "@/components/icons/zonos";
import { PageLink } from "./page-link";

export function SiteHeader() {
  return <ZonosNavbar pathname={usePathname()} Link={PageLink} logo={<ZonosIcon />} />;
}
