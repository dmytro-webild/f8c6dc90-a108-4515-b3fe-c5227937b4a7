import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Layout() {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 20);

      if (currentScrollY <= 20) {
        // At the top of the page -> header is visible
        setVisible(true);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling UP -> reveal header smoothly
        setVisible(true);
      } else {
        // Scrolling DOWN -> hide header
        setVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Lock body scroll when drawer menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#work" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  const isHeaderShown = visible || menuOpen;

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground selection:bg-accent selection:text-accent-foreground font-sans">
      {/* Smart Scroll Navigation Header (Headroom Style) */}
      <header
        data-webild-section="Header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out py-4 ${
          isHeaderShown
            ? `translate-y-0 opacity-100 ${
                scrolled
                  ? "bg-background/95 backdrop-blur-md border-b border-border shadow-md text-foreground"
                  : "bg-background/80 backdrop-blur-md border-b border-border/40 text-foreground"
              }`
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo - Clean, bold wordmark (Prepared for image logo swap) */}
          <a href="#hero" className="flex items-center gap-2 group">
            {/* To swap with an image logo file, replace the text span below with:
                <img src="https://img.b2bpic.net/free-photo/young-creative-people-working-together-with-laptop-group-cool-guys-working-new-project-while-spending-time-modern-office_574295-5685.jpg" alt="Young creative people working together with laptop Group of cool guys working on new project while spending time in mode" className="h-7 w-auto" />
            */}
            <span className="font-heading font-extrabold text-xl md:text-2xl tracking-tight text-foreground group-hover:text-accent transition-colors">
              Solid Rock Design
            </span>
          </a>

          {/* Minimalist Hamburger Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-background/80 px-4 py-2 text-sm font-semibold text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-200 shadow-sm cursor-pointer"
            aria-label="Open Navigation Menu"
            aria-expanded={menuOpen}
          >
            <span className="font-mono text-xs uppercase tracking-wider">Menu</span>
            <Menu className="size-4" />
          </button>
        </div>
      </header>

      {/* Full-Height Slide-Out Drawer Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Slide-out Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-background text-foreground shadow-2xl border-l border-border flex flex-col justify-between p-8 md:p-10 overflow-y-auto"
              aria-label="Navigation Drawer"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-border">
                <a
                  href="#hero"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 group"
                >
                  {/* To swap with an image logo file:
                      <img src="https://img.b2bpic.net/free-photo/laptop-wooden-cubes-arrangement_23-2149386331.jpg" alt="Laptop and wooden cubes arrangement" className="h-7 w-auto" />
                  */}
                  <span className="font-heading font-extrabold text-xl tracking-tight text-foreground group-hover:text-accent transition-colors">
                    Solid Rock Design
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full p-2.5 text-foreground hover:bg-muted hover:text-accent transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="size-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="my-auto py-8">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
                  Navigation
                </p>
                <nav className="flex flex-col gap-3">
                  {navLinks.map((link, index) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between text-2xl md:text-3xl font-heading font-bold text-foreground hover:text-accent transition-colors py-3 border-b border-border/40"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs font-normal text-muted-foreground group-hover:text-accent transition-colors">
                        0{index + 1}
                      </span>
                    </a>
                  ))}
                </nav>

                {/* Strategy Consultation CTA Button */}
                <div className="mt-8">
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-4 text-base font-semibold text-accent-foreground shadow-md transition-all duration-300 hover:bg-accent/90 hover:scale-[1.02]"
                  >
                    <span>Schedule a Strategy Consultation</span>
                    <ArrowRight className="size-5" />
                  </a>
                </div>
              </div>

              {/* Drawer Footer Details */}
              <div className="pt-6 border-t border-border flex flex-col gap-2 font-mono text-xs text-muted-foreground">
                <p className="text-foreground font-semibold">Solid Rock Design LLC</p>
                <p>Nevada, USA &bull; European Engineering & US Market Agility</p>
                <a
                  href="mailto:hello@solidrockdesign.org"
                  className="text-accent hover:underline mt-1 font-sans text-sm"
                >
                  hello@solidrockdesign.org
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Site Footer */}
      <footer data-section="footer" className="bg-deep text-deep-foreground border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <span className="font-bold text-2xl tracking-tight text-white">
                  Solid Rock Design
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
                <li>Schedule a Strategy Consultation</li>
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
