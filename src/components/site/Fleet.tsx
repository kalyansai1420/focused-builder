import { motion } from "framer-motion";
import { Users, Briefcase, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import sedan from "@/assets/fleet-sedan.jpg";
import suv from "@/assets/fleet-suv.jpg";
import innova from "@/assets/fleet-innova.jpg";

const fleet = [
  {
    name: "Sedan",
    tag: "Best for couples",
    img: sedan,
    oneway: 14,
    round: 13,
    seats: 4,
    bags: 2,
    popular: false,
    features: ["AC cabin", "Music system", "Comfort seating"],
  },
  {
    name: "SUV",
    tag: "Most Popular",
    img: suv,
    oneway: 19,
    round: 18,
    seats: 7,
    bags: 5,
    popular: true,
    features: ["Premium interior", "Extra legroom", "Large boot"],
  },
  {
    name: "Innova Crysta",
    tag: "Best for groups",
    img: innova,
    oneway: 23,
    round: 21,
    seats: 8,
    bags: 6,
    popular: false,
    features: ["Captain seats", "Premium ride", "Family friendly"],
  },
];

export function Fleet() {
  return (
    <section id="fleet" className="py-20 sm:py-28 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Fleet"
          title="Pick the ride that fits your journey"
          subtitle="Clean, maintained, and driven by verified professionals. Every vehicle, transparent pricing."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fleet.map((v, i) => (
            <motion.article
              key={v.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative rounded-3xl bg-card border overflow-hidden hover:-translate-y-1 transition-all duration-300 shadow-soft hover:shadow-elevated ${
                v.popular ? "border-cta/40 ring-1 ring-cta/20" : "border-border"
              }`}
            >
              {v.popular && (
                <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-gradient-cta text-cta-foreground text-[11px] font-semibold uppercase tracking-wider shadow-glow">
                  {v.tag}
                </div>
              )}

              <div className="relative aspect-[16/10] bg-gradient-to-br from-primary/5 to-secondary overflow-hidden">
                <img
                  src={v.img}
                  alt={`${v.name} taxi`}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {v.name}
                  </h3>
                  {!v.popular && (
                    <span className="text-xs text-muted-foreground">{v.tag}</span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <PriceBlock label="One-Way" value={v.oneway} />
                  <PriceBlock label="Round Trip" value={v.round} accent />
                </div>

                <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-primary" />
                    {v.seats} seats
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-primary" />
                    {v.bags} bags
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button asChild variant={v.popular ? "cta" : "default"} className="w-full mt-5">
                  <a href="#book">
                    Book {v.name}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PriceBlock({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`rounded-xl p-3 ${accent ? "bg-primary/10" : "bg-secondary"}`}>
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
        {label}
      </div>
      <div className="mt-0.5 flex items-baseline gap-1">
        <span className="font-display text-2xl font-bold text-foreground">₹{value}</span>
        <span className="text-xs text-muted-foreground">/km</span>
      </div>
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  light,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto text-center"
    >
      <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${light ? "bg-white/10 text-white" : "bg-primary/10 text-primary"}`}>
        {eyebrow}
      </div>
      <h2 className={`mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${light ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
