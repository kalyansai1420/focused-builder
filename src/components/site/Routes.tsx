import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { SectionHeader } from "./Fleet";

const cities = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Salem",
  "Trichy",
  "Tirunelveli",
  "Erode",
  "Vellore",
  "Thanjavur",
  "Thoothukudi",
  "Kanyakumari",
  "Dindigul",
  "Karur",
  "Namakkal",
  "Dharmapuri",
  "Krishnagiri",
  "Cuddalore",
  "Nagapattinam",
  "Sivaganga",
  "Virudhunagar",
  "Theni",
  "Pudukkottai",
  "Perambalur",
  "Ariyalur",
  "Kallakurichi",
  "Chengalpattu",
  "Kanchipuram",
  "Tiruvallur",
  "Ranipet",
  "Tirupathur",
  "Tiruvannamalai",
  "Viluppuram",
  "Tiruvarur",
  "Mayiladuthurai",
  "Tenkasi",
  "Tiruppur",
  "Nilgiris",
  "Rameswaram",
  "Kodaikanal",
  "Kumbakonam",
  "Bengaluru",
  "Puducherry",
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
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-secondary border border-border text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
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
              className="group relative rounded-2xl bg-card border border-border p-3 sm:p-4 hover:border-primary hover:shadow-soft hover:-translate-y-0.5 transition-all overflow-hidden"
            >
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
                  <div className="h-7 w-7 sm:h-9 sm:w-9 shrink-0 rounded-lg bg-primary/10 grid place-items-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary group-hover:text-white" />
                  </div>
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="font-semibold text-[13px] sm:text-sm text-foreground break-words">{city}</div>
                    <div className="text-[10px] sm:text-[11px] text-muted-foreground whitespace-nowrap mt-0.5 sm:mt-0">Drop taxi</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all hidden sm:block" />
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
