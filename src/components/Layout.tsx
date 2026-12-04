import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#work" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground selection:bg-accent selection:text-accent-foreground font-sans">
      {/* Navigation Header */}
      <header
        data-webild-section="Header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-md shadow-sm border-b border-border/80 py-3.5" : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background font-black text-sm transition-transform duration-300 group-hover:scale-105">
              SR
            </span>
            <div className="flex flex-col">
              <span className="font-bold text-base md:text-lg tracking-tight text-foreground leading-none group-hover:text-accent transition-colors">
                SOLID ROCK DESIGN
              </span>
              <span className="text-[0.625rem] font-mono text-muted-foreground tracking-widest uppercase mt-0.5">
                NEVADA LLC
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition-all duration-300 hover:bg-accent/90 hover:scale-[1.03]"
            >
              <span>Free Strategy Call</span>
              <ArrowRight className="size-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-foreground hover:bg-muted"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border bg-background px-6 py-6 shadow-xl">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-foreground hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-sm"
              >
                <span>Free Strategy Call</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow pt-16">
        <Outlet />
      </main>

      {/* Site Footer */}
      <footer data-section="footer" className="bg-deep text-deep-foreground border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground font-black text-sm">
                  SR
                </span>
                <span className="font-bold text-xl tracking-tight text-white">
                  SOLID ROCK DESIGN   LLC
                </span>
              </div>
              <p className="max-w-md text-sm text-white/70 leading-relaxed">
                Strategic web design, brand identity, and AI workflow automation. European engineering precision combined with Nevada market agility to drive measurable business growth for US startups and enterprises.
              </p>
              <div className="mt-2 font-mono text-xs text-white/50">
                Registered Entity: Solid Rock Design LLC &bull; Nevada, USA
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                Navigation
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-white/80">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                Core Offerings
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-white/80">
                <li>Custom Web Design & Dev</li>
                <li>AI Workflow Automation</li>
                <li>Conversion Optimization</li>
                <li>Brand Identity & Strategy</li>
                <li>Free Strategy Call</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>&copy; {new Date().getFullYear()} Solid Rock Design LLC. All rights reserved.</p>
            <p>Nevada LLC &bull; Built with European Precision &amp; US Agility</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
