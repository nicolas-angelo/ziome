import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";
import "../styles/footer.css";

type FooterGroup = {
  title: string;
  items: readonly { label: string; href?: string }[];
};

type FooterProps = {
  brand: ReactNode;
  copyright: string;
  groups: readonly FooterGroup[];
  Link?: "a" | ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>;
  divider?: boolean;
};

export function Footer({ brand, copyright, groups, Link = "a", divider }: FooterProps) {
  return (
    <footer
      className="site-footer m-0 grid max-w-none grid-cols-1 gap-8 border-0 border-t border-solid border-border bg-black/60 px-[5%] pt-10 pb-6 sm:gap-10 sm:pt-12"
      data-divider={divider || undefined}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="site-footer-brand">{brand}</div>
        {groups.length > 0 && (
          <nav
            aria-label="Footer navigation"
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-3 sm:gap-10"
          >
            {groups.map(({ title, items }) => (
              <div key={title}>
                <h2 className="m-0 mb-3 font-sans text-sm font-medium text-muted-foreground">{title}</h2>
                <ul className="m-0 list-none p-0">
                  {items.map(({ label, href }) => (
                    <li key={label} className="m-0">
                      {href ? (
                        <Link
                          href={href}
                          className="inline-flex min-h-11 items-center gap-2 py-2 font-sans text-sm font-semibold text-foreground transition-colors hover:text-primary"
                        >
                          {label}
                        </Link>
                      ) : (
                        <span className="inline-flex min-h-11 items-center py-2 font-sans text-sm font-semibold text-foreground">
                          {label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
      </div>
      <p className="site-footer-copyright m-0 flex items-center justify-center gap-2 text-center text-xs leading-relaxed tracking-[1px] text-muted-foreground">
        <span className="text-lg leading-none">©</span>
        <span>{copyright}</span>
      </p>
    </footer>
  );
}
