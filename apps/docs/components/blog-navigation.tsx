// A local React entry enables Blume's Astro renderer for the shared navbar.
import { ZonosNavbar } from "@zonos/ui/components/zonos-navbar";
import { ZonosIcon } from "@zonos/ui/components/zonos-icon";

export default function BlogNavigation({ pathname }: { pathname: string }) {
  return <ZonosNavbar pathname={pathname} logo={<ZonosIcon />} />;
}
