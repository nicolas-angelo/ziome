"use client";

import type { ComponentType, AnchorHTMLAttributes } from "react";
import { useEffect, useRef, useState } from "react";
import { ZonosIcon } from "./zonos-icon";


type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
export function Navigation({ pathname, Link = "a" }: {
  pathname: string;
  Link?: ComponentType<LinkProps> | "a";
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
      if (event.key === "Escape") {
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

  const brand = (
    <Link href="/" aria-label="Zonos home" className="brand" onClick={() => setOpen(false)}>
      <ZonosIcon /><span>zonos</span>
    </Link>
  );
  const links = [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs" },
    { label: "Blog", href: "/blog" },
    // { label: "Story", href: "/story" },
    // { label: "Proactive Agents", href: "/proactive", isNew: true },
  ].map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className="inline-flex items-center gap-2"
      onClick={() => {
        setOpen(false);
      }}
    >
      {label}
    </Link>
  ));
  const accountActions = (
    <div className="nav-account-actions">
      {[
        { label: "Sign In", href: "/sign-in", className: "nav-sign-in" },
        { label: "Early Access", href: "/early-access", className: "nav-access" },
      ].map(({ label, href, className }) => (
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
  const glyph = (
    <span className="menu-glyph" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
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
      <header
        ref={headerRef}
        className="site-header group/header"
        data-scrolled={scrolled && !open}
        data-menu-open={open}
        data-nav-theme={open ? "dark" : surface}
      >
        <nav className="site-nav" aria-label="Main navigation">
          {brand}
          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {glyph}
          </button>
          <div className="site-nav-links">
            {links}
            {accountActions}
          </div>
        </nav>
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
      </header>
    </>
  );
}
