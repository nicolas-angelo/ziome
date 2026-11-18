"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 641px)");
    const resize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", resize);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="site-header"
      data-scrolled={scrolled}
      data-menu-open={open}
    >
      <nav className="site-nav" aria-label="Main navigation">
        <a
          className="brand"
          href="/"
          aria-label="Zonos Labs home"
          onClick={() => setOpen(false)}
        >
          <img src="/zonos-mark.svg" alt="" />
          <span>zonos</span>
          <span className="labs-word">labs</span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-glyph" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <div className="site-nav-links" id="site-navigation">
          <a
            onClick={() => setOpen(false)}
            href="/story"
            aria-current={pathname === "/story" ? "page" : undefined}
          >
            Story
          </a>
          {/* biome-ignore lint/a11y/useValidAnchor: This link navigates to a homepage section and also closes the dropdown. */}
          <a href={"/#world"} onClick={() => setOpen(false)}>
            Sectors
          </a>
          {/* biome-ignore lint/a11y/useValidAnchor: This link navigates to a homepage section and also closes the dropdown. */}
          <a href={"/#projects"} onClick={() => setOpen(false)}>
            Projects
          </a>
        </div>
      </nav>
    </header>
  );
}
