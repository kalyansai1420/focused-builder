import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Home", href: "#home" },
  { label: "Fleet", href: "#fleet" },
  { label: "Routes", href: "#routes" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/90 backdrop-blur-xl border-b border-border shadow-sm"
        : "bg-transparent"
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <img src="/logo.png" alt="RGK Taxi Booking" className="h-16 sm:h-20 w-auto object-contain" />
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary rounded-lg hover:bg-black/5 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919150367556"
              className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-foreground/90 hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              +91 91503 67556
            </a>
            <a
              href="tel:+919578606586"
              className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-foreground/90 hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              +91 95786 06586
            </a>
            <Button asChild variant="cta" size="sm">
              <a href="#book">Book Ride</a>
            </Button>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-foreground hover:bg-black/5 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-border shadow-lg"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-foreground/85 rounded-lg hover:bg-black/5 transition"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2 grid grid-cols-2 gap-2">
                <Button asChild variant="outline" size="sm">
                  <a href="tel:+919150367556">
                    <Phone className="h-4 w-4 mr-1.5" />
                    Call
                  </a>
                </Button>
                <Button asChild variant="cta" size="sm">
                  <a href="#book" onClick={() => setOpen(false)}>Book Ride</a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
