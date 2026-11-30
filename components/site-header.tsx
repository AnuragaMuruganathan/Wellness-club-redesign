"use client";

import { useEffect, useRef, useState } from "react";
import ArrowUpRight from "@/components/arrow";
import ResponsiveImage from "@/components/responsive-image";
import { navItems, RESERVATION_URL } from "@/lib/content";

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let scheduled = false;
    const update = () => {
      scheduled = false;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 12);
      const club = document.getElementById("club");
      if (club && scrollY < club.offsetTop - window.innerHeight * 0.35) {
        setActiveSection("");
        return;
      }
      if (Math.ceil(scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) {
        setActiveSection("visit");
        return;
      }
      const marker = scrollY + window.innerHeight * 0.3;
      let current = "";
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) current = item.id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const main = document.querySelector("main");
    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");

    const menu = menuRef.current;
    const focusable = Array.from(menu?.querySelectorAll<HTMLElement>(focusableSelector) ?? []);
    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      toggleRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Holywings Wellness Club, back to top" onClick={() => setMenuOpen(false)}>
          <ResponsiveImage name="logo-full" alt="Holywings Wellness Club" sizes="(max-width: 700px) 152px, (max-width: 1180px) 158px, 184px" priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.id} href={item.href} className={activeSection === item.id ? "active" : ""} aria-current={activeSection === item.id ? "location" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="button button--dark header-cta" href={RESERVATION_URL} target="_blank" rel="noreferrer">
          Book a class <ArrowUpRight />
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </div>
      {menuOpen && (
        <nav ref={menuRef} id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="mobile-menu-links">
            {navItems.map((item) => (
              <a key={item.id} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}<ArrowUpRight />
              </a>
            ))}
          </div>
          <div className="mobile-menu-footer">
            <p>Open daily · 07:00—00:00</p>
            <a className="button button--dark" href={RESERVATION_URL} target="_blank" rel="noreferrer">
              Book a class <ArrowUpRight />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
