import { motion } from "framer-motion";
import { DoorOpen, Wallet, UserCheck, RefreshCw, Clock, ShieldCheck } from "lucide-react";
import { SectionHeader } from "./Fleet";

const features = [
  { icon: DoorOpen, title: "Door-to-door pickup", desc: "We pick you up from your doorstep and drop at the exact location." },
  { icon: Wallet, title: "Transparent pricing", desc: "No hidden charges, no return fare. What you see is what you pay." },
  { icon: UserCheck, title: "Verified drivers", desc: "Background-checked, experienced drivers who know every route." },
  { icon: RefreshCw, title: "Flexible trips", desc: "One-way, round-trip, multi-city — we adapt to your travel plan." },
  { icon: Clock, title: "24/7 availability", desc: "Book anytime, day or night. Our support is always reachable." },
  { icon: ShieldCheck, title: "Safe & insured", desc: "GPS-tracked rides with insurance coverage for full peace of mind." },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why RGK"
          title="Built for travelers who value their time"
          subtitle="A taxi service designed around what actually matters — reliability, price, and a stress-free ride."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative rounded-2xl bg-card border border-border p-6 hover:shadow-elevated hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-teal grid place-items-center shadow-soft group-hover:scale-110 transition-transform">
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
