import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

const linkCols = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Fleet", href: "#fleet" },
      { label: "Routes", href: "#routes" },
      { label: "Services", href: "#services" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Top Routes",
    links: [
      { label: "Chennai → Bengaluru", href: "#book" },
      { label: "Madurai → Chennai", href: "#book" },
      { label: "Coimbatore → Kodaikanal", href: "#book" },
      { label: "Trichy → Bengaluru", href: "#book" },
      { label: "Salem → Chennai", href: "#book" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms & Conditions", href: "#" },
      { label: "Cancellation Policy", href: "#" },
      { label: "Refund Policy", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-navy-deep text-white pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-12 border-b border-white/10">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-gradient-cta grid place-items-center shadow-glow">
                <span className="text-cta-foreground font-display font-bold">R</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-lg">RGK</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-teal">Taxi Booking</span>
              </div>
            </a>
            <p className="mt-5 text-sm text-white/65 leading-relaxed max-w-sm">
              Affordable and reliable one-way taxi services across Tamil Nadu &
              Bengaluru. Professional drivers, transparent pricing, 24/7 support.
            </p>

            <div className="mt-6 space-y-2.5">
              <a href="tel:+919629416261" className="flex items-center gap-2.5 text-sm text-white/80 hover:text-teal transition">
                <Phone className="h-4 w-4 text-teal" />
                +91 96294 16261
              </a>
              <a href="mailto:rgktaxibooking@gmail.com" className="flex items-center gap-2.5 text-sm text-white/80 hover:text-teal transition">
                <Mail className="h-4 w-4 text-teal" />
                rgktaxibooking@gmail.com
              </a>
              <div className="flex items-center gap-2.5 text-sm text-white/80">
                <MapPin className="h-4 w-4 text-teal" />
                Tamil Nadu · Bengaluru · Puducherry
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 grid place-items-center text-white/70 hover:bg-teal hover:text-white hover:border-teal transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {linkCols.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/90">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-white/65 hover:text-teal transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} RGK Taxi Booking. All rights reserved.</p>
          <p>Built for travelers across South India.</p>
        </div>
      </div>
    </footer>
  );
}
