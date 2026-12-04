import { Badge } from "./badge";
import { Brand } from "./brand";
import { PageLink } from "./page-link";

const footerGroups: {
  title: string;
  items: { label: string; href?: string; isNew?: boolean }[];
}[] = [
  // {
  //   title: "Products",
  //   items: [{ label: "Proactive Agents", href: "/proactive", isNew: true }],
  // },
  {
    title: "Developers",
    items: [{ label: "CLI", href: "/cli" }, { label: "MCP" }],
  },
  {
    title: "Resources",
    items: [
      { label: "Documentation", href: "/docs" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About" },
      { label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="m-0 grid max-w-none grid-cols-1 gap-8 border-0 border-t border-solid border-border bg-black/60 px-[5%] pt-10 pb-6 sm:gap-10 sm:pt-12">
      <div className="mx-auto w-full max-w-[1440px]">
        <Brand />
        <nav
          aria-label="Footer navigation"
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-3 sm:gap-10"
        >
          {footerGroups.map(({ title, items }) => (
            <div key={title}>
              <h2 className="m-0 mb-3 font-sans text-sm font-medium text-muted-foreground">
                {title}
              </h2>
              <ul className="m-0 list-none p-0">
                {items.map((item) => (
                  <li key={item.label} className="m-0">
                    {"href" in item && item.href ? (
                      <PageLink
                        href={item.href}
                        className="inline-flex min-h-11 items-center gap-2 py-2 font-sans text-sm font-semibold text-foreground transition-colors hover:text-primary"
                      >
                        {item.label}
                        {"isNew" in item && item.isNew && (
                          <Badge variant="new">New</Badge>
                        )}
                      </PageLink>
                    ) : (
                      <span className="inline-flex min-h-11 items-center py-2 font-sans text-sm font-semibold text-foreground">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="m-0 flex items-center justify-center gap-2 text-center font-[family-name:var(--font-footer)] text-xs leading-relaxed tracking-[1px] text-muted-foreground">
        <span className="text-lg leading-none">©</span>
        <span>2026 VANDAL LABS</span>
      </p>
    </footer>
  );
}
