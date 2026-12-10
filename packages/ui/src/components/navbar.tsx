"use client";

import type { ComponentType, AnchorHTMLAttributes, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";


import { NavbarBrand, NavbarShell, NavbarToggle } from "./navbar-shell";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NavLink = ComponentType<LinkProps> | "a";

type Item = { label: string; href: string; icon?: string; className?: string };
type GroupItem = Omit<Item, "href"> & { href?: string };
type Group = { label: string; items: GroupItem[] };

function LinkGroup({ group, pathname, Link, onNavigate }: {
  group: Group;
  pathname: string;
  Link: NavLink;
  onNavigate: () => void;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (details.current?.open && !details.current.contains(event.target as Node)) {
        details.current.open = false;
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details
      className="nav-resources"
      ref={details}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.stopPropagation();
          event.currentTarget.open = false;
          summary.current?.focus();
        }
      }}
    >
      <summary ref={summary}>
        {group.label}
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </summary>
      <div className="nav-resource-links">
        {group.items.map(({ label, href, icon }) => {
          const content = (
            <>
              {icon && <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>}
              {label}
            </>
          );

          return href ? (
            <Link
              key={label}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => {
                if (details.current) details.current.open = false;
                onNavigate();
              }}
            >
              {content}
            </Link>
          ) : (
            <span key={label} className="nav-resource-label">{content}</span>
          );
        })}
      </div>
    </details>
  );
}

export function Navigation({
  pathname, Link = "a", logo, title, homeLabel, items, actions = [], status, variant,
}: {
  pathname: string;
  Link?: NavLink;
  logo: ReactNode;
  title?: string;
  homeLabel: string;
  items: (Item | Group)[];
  actions?: Item[];
  status?: ReactNode;
  variant?: "marketplace";
}) {
  const [scrolled, setScrolled] = useState(false);
  const [surface, setSurface] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const scrollLocked = useRef(false);
  useEffect(() => {
    if (!pathname) return;
    // Re-evaluate the sections after a route change as the header persists.
    const lightSections = Array.from(
      document.querySelectorAll<HTMLElement>('main [data-nav-theme="light"]'),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      if (scrollLocked.current) return;
      setScrolled(window.scrollY > 24);
      const nav = headerRef.current?.querySelector(".site-nav");
      if (!nav) return;
      const bounds = nav.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const overLight = lightSections.some((section) => {
        const rect = section.getBoundingClientRect();
        return (
          rect.top <= centerY &&
          rect.bottom > centerY &&
          rect.left <= centerX &&
          rect.right > centerX
        );
      });
      setSurface(overLight ? "light" : "dark");
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const desktop = matchMedia("(min-width: 641px)");
    const resize = () => {
      if (desktop.matches) setOpen(false);
      scheduleUpdate();
    };
    const observer = new ResizeObserver(scheduleUpdate);
    for (const section of lightSections) observer.observe(section);
    if (headerRef.current) observer.observe(headerRef.current);
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    desktop.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      desktop.removeEventListener("change", resize);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const scrollPosition = window.scrollY;
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };
    const previousRootOverflow = document.documentElement.style.overflow;
    scrollLocked.current = true;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const dismissOnFocusOutside = (event: FocusEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("focusin", dismissOnFocusOutside);
    return () => {
      Object.assign(document.body.style, previousBodyStyles);
      document.documentElement.style.overflow = previousRootOverflow;
      scrollLocked.current = false;
      window.scrollTo({ top: scrollPosition, behavior: "instant" });
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("focusin", dismissOnFocusOutside);
    };
  }, [open]);

  const hasMenu = items.length > 0 || actions.length > 0 || Boolean(status);
  const links = items.map((item) =>
    "items" in item ? (
      <LinkGroup key={item.label} group={item} pathname={pathname} Link={Link} onNavigate={() => setOpen(false)} />
    ) : (
      <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>
        {item.label}
      </Link>
    ),
  );
  const accountActions = (status || actions.length > 0) && (
    <div className="nav-account-actions">
      {status}
      {actions.map(({ label, href, className }) => (
        <Link
          key={href}
          href={href}
          className={className}
          aria-current={pathname === href ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {label}
        </Link>
      ))}
    </div>
  );
  return (
    <>
      {open && (
        <button
          type="button"
          className="mobile-nav-backdrop"
          aria-label="Dismiss navigation"
          tabIndex={-1}
          onClick={() => setOpen(false)}
        />
      )}
      <NavbarShell
        ref={headerRef}
        data-nav-variant={variant}
        data-scrolled={scrolled && !open}
        data-menu-open={open}
        data-nav-theme={open ? "dark" : surface}
        bar={
          <>
            <NavbarBrand Link={Link} href="/" aria-label={homeLabel} logo={logo} title={title} onClick={() => setOpen(false)} />
            {hasMenu && (
              <>
                <NavbarToggle
                  ref={toggleRef}
                  aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={open}
                  aria-controls="mobile-navigation"
                  onClick={() => setOpen((value) => !value)}
                />
                <div className="site-nav-links">
                  {links}
                  {accountActions}
                </div>
              </>
            )}
          </>
        }
      >
        {hasMenu && (
          <div className="mobile-nav-fold" inert={!open}>
            <div className="mobile-nav-clip">
              <nav
                id="mobile-navigation"
                className="mobile-nav-links"
                aria-label="Mobile navigation"
              >
                {links}
                {accountActions}
              </nav>
            </div>
          </div>
        )}
      </NavbarShell>
    </>
  );
}
