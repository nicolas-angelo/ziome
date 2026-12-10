import type { ComponentProps, ReactNode } from "react";

export function NavbarShell({
  bar, children, ...header
}: Omit<ComponentProps<"header">, "className"> & { bar: ReactNode }) {
  return (
    <header {...header} className="site-header group/header">
      <nav className="site-nav" aria-label="Main navigation">
        {bar}
      </nav>
      {children}
    </header>
  );
}

export function NavbarBrand({
  logo, title, divided, Link = "a", ...link
}: Omit<ComponentProps<"a">, "className" | "title" | "href"> & {
  logo: ReactNode;
  title?: string;
  divided?: boolean;
  href: string;
  Link?: React.ComponentType<React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> | "a";
}) {
  return (
    <Link {...link} className="brand">
      {logo}
      {divided && <span aria-hidden="true" className="navbar-brand-divider" />}
      {title && <span>{title}</span>}
    </Link>
  );
}

export function NavbarToggle(props: Omit<ComponentProps<"button">, "className" | "children" | "type">) {
  return (
    <button {...props} type="button" className="menu-toggle">
      <span className="menu-glyph" aria-hidden="true"><span /><span /><span /></span>
    </button>
  );
}
