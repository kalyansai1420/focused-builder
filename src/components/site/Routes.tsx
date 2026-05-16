import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { SectionHeader } from "./Fleet";

const cities = [
  "Chennai", "Bengaluru", "Coimbatore", "Madurai", "Trichy", "Salem",
  "Erode", "Tirunelveli", "Puducherry", "Vellore", "Kodaikanal",
  "Dindigul", "Tiruppur", "Kanchipuram", "Thanjavur", "Karur",
  "Cuddalore", "Theni", "Tenkasi", "Krishnagiri",
];

export function Routes() {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () => cities.filter((c) => c.toLowerCase().includes(q.trim().toLowerCase())),
    [q],
  );

  return (
    <section id="routes" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Coverage"
          title="20+ cities across Tamil Nadu & Bengaluru"
          subtitle="From metros to hill stations — we drive the routes that matter to you."
        />

        <div className="mt-10 max-w-md mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search your city…"
            maxLength={60}
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition-all"
          />
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {filtered.map((city, i) => (
            <motion.a
              key={city}
              href="#book"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.4) }}
              className="group relative rounded-2xl bg-card border border-border p-4 hover:border-teal hover:shadow-soft hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg bg-teal-soft grid place-items-center group-hover:bg-teal group-hover:text-white transition-colors">
                    <MapPin className="h-4 w-4 text-teal group-hover:text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">{city}</div>
                    <div className="text-[11px] text-muted-foreground">Drop taxi</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </div>
            </motion.a>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No cities match "{q}". Call us — we cover more places than listed.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
