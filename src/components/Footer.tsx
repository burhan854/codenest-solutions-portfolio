import { ArrowUp } from "lucide-react";
import Logo from "./Logo";
import { navLinks, services, socialLinks } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-950/60">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric to-transparent" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-electric/15 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-5">
            <a href="#home" aria-label="Back to top of CodeNest Solutions" className="rounded-lg">
              <Logo />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-white/55">
              A professional website development agency building digital experiences that drive growth.
            </p>
            <p className="font-display text-sm font-semibold text-electric-200">Building Digital Experiences That Drive Growth.</p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">Explore</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-electric-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">Services</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.title}>
                  <a href="#services" className="text-sm text-white/70 transition-colors hover:text-electric-300">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/50">Follow Us</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/70 transition-colors hover:text-electric-300"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-primary mt-8 !px-5 !py-2.5 text-sm">
              Contact Us
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/45">
            © {year} CodeNest Solutions. All rights reserved.
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-all duration-300 hover:-translate-y-1 hover:text-electric-300"
          >
            <ArrowUp className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
