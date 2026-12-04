import { siteFooter } from "@zonos/site-content/footer";
import { Footer } from "@zonos/ui/components/footer";
import { Brand } from "./brand";
import { PageLink } from "./page-link";

export function SiteFooter() {
  return <Footer {...siteFooter} brand={<Brand />} Link={PageLink} />;
}
