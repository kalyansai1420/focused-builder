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
    <footer id="contact" className="bg-background text-foreground pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-12 border-b border-border">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <img src="/logo.png" alt="RGK Taxi Booking" className="h-24 sm:h-28 w-auto object-contain" />
            </a>
            <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-sm">
              Affordable and reliable one-way taxi services across Tamil Nadu &
              Bengaluru. Professional drivers, transparent pricing, 24/7 support.
            </p>

            <div className="mt-6 space-y-2.5">
              <a href="tel:+919150367556" className="flex items-center gap-2.5 text-sm text-foreground/80 hover:text-primary transition">
                <Phone className="h-4 w-4 text-primary" />
                +91 91503 67556
              </a>
              <a href="tel:+919578606586" className="flex items-center gap-2.5 text-sm text-foreground/80 hover:text-primary transition">
                <Phone className="h-4 w-4 text-primary" />
                +91 95786 06586
              </a>
              <a href="mailto:vasu915036@gmail.com" className="flex items-center gap-2.5 text-sm text-foreground/80 hover:text-primary transition">
                <Mail className="h-4 w-4 text-primary" />
                Vasu915036@gmail.com
              </a>
              <div className="flex items-center gap-2.5 text-sm text-foreground/80">
                <MapPin className="h-4 w-4 text-primary" />
                Tamil Nadu · Bengaluru · Puducherry
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social"
                  className="h-9 w-9 rounded-lg bg-muted border border-border grid place-items-center text-foreground/70 hover:bg-primary hover:text-white hover:border-primary transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {linkCols.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} RGK Taxi Booking. All rights reserved.</p>
          <p>Built for travelers across South India.</p>
        </div>
      </div>
    </footer>
  );
}
