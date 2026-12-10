// A local React entry enables Blume's Astro renderer for the shared navbar.
import { ZonosNavbar } from "@zonos/ui/components/zonos-navbar";

export default function BlogNavigation({ pathname }: { pathname: string }) {
  return <ZonosNavbar pathname={pathname} />;
}
