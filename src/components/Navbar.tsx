import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  // Solid background after scrolling + scroll-spy for active link
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const offset = window.innerHeight * 0.35;
      let current = "#home";
      for (const link of navLinks) {
        const section = document.querySelector<HTMLElement>(link.href);
        if (section && section.offsetTop <= window.scrollY + offset) {
          current = link.href;
        }
      }
      // Reached the bottom of the page: highlight the last section
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = navLinks[navLinks.length - 1].href;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock background scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-ink/80 py-3 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(31,107,255,0.4)]"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <a href="#home" onClick={closeMenu} aria-label="CodeNest Solutions home" className="rounded-lg">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-electric/25 ring-1 ring-electric-400/40" />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            Contact Us
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="drawer mx-4 mt-3 rounded-3xl border border-white/10 bg-navy-950/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 font-medium transition-colors ${
                      isActive ? "bg-electric/20 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && <span className="h-2 w-2 rounded-full bg-electric-300" />}
                  </a>
                </li>
              );
            })}
          </ul>
          <a href="#contact" onClick={closeMenu} className="btn-primary mt-4 w-full">
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
