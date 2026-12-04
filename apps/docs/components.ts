import { defineComponents } from "blume";
import DocsNavigation from "./components/docs-navigation";

export default defineComponents({
  layout: { PageHeader: { component: DocsNavigation, client: "load" } },
});
