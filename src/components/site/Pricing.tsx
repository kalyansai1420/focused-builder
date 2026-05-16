import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "./Fleet";

const plans = [
  {
    name: "Sedan",
    oneway: 14, round: 13,
    perks: ["4 passengers", "2 bags", "AC cabin", "Toll & parking extra"],
  },
  {
    name: "SUV",
    oneway: 19, round: 18,
    popular: true,
    perks: ["7 passengers", "5 bags", "Premium interior", "Priority support"],
  },
  {
    name: "Innova Crysta",
    oneway: 23, round: 21,
    perks: ["8 passengers", "6 bags", "Captain seats", "Best for family"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title="Honest per-kilometer pricing"
          subtitle="No surge, no hidden charges. Round trips are even cheaper per km."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl p-7 transition-all ${
                p.popular
                  ? "bg-gradient-brand text-white shadow-elevated scale-100 md:scale-105 border border-teal/30"
                  : "bg-card text-foreground border border-border shadow-soft hover:shadow-elevated"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-cta text-cta-foreground text-[11px] font-semibold uppercase tracking-wider shadow-glow">
                  <Sparkles className="h-3 w-3" /> Most chosen
                </div>
              )}

              <h3 className="font-display text-xl font-bold">{p.name}</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold">₹{p.oneway}</span>
                <span className={`text-sm ${p.popular ? "text-white/70" : "text-muted-foreground"}`}>
                  /km one-way
                </span>
              </div>
              <div className={`mt-1 text-sm ${p.popular ? "text-white/90" : "text-primary"}`}>
                ₹{p.round}/km round-trip
              </div>

              <ul className="mt-6 space-y-2.5">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-sm">
                    <Check className={`h-4 w-4 shrink-0 ${p.popular ? "text-white" : "text-primary"}`} />
                    <span className={p.popular ? "text-white/90" : "text-foreground/80"}>{perk}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={p.popular ? "secondary" : "default"}
                className={`w-full mt-7 ${p.popular ? "text-primary hover:text-primary font-bold shadow-md" : ""}`}
              >
                <a href="#book">Book {p.name}</a>
              </Button>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Driver bata, toll & parking extra · Minimum 250 km for outstation trips
        </p>
      </div>
    </section>
  );
}
