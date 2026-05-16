import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeader } from "./Fleet";

const reviews = [
  {
    name: "Priya Sharma",
    route: "Madurai → Chennai",
    rating: 5,
    text: "Excellent one-way taxi service with transparent pricing and smooth travel experience. The driver was punctual and very professional.",
    initial: "P",
  },
  {
    name: "Karthik Raj",
    route: "Chennai → Bengaluru",
    rating: 5,
    text: "Booked an SUV for a family trip. The car was spotless, the driver knew every shortcut, and the price was exactly what they quoted.",
    initial: "K",
  },
  {
    name: "Anjali Menon",
    route: "Coimbatore → Kodaikanal",
    rating: 5,
    text: "I've used RGK three times now. Reliable every single time. No surprise charges, no waiting. This is how taxi services should be.",
    initial: "A",
  },
  {
    name: "Vikram Iyer",
    route: "Bengaluru → Trichy",
    rating: 5,
    text: "Last-minute booking at 11pm and they confirmed in two minutes. The Innova was comfortable for the overnight ride. Highly recommend.",
    initial: "V",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, []);

  const r = reviews[i];

  return (
    <section className="py-20 sm:py-28 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Reviews"
          title="Trusted by thousands of travelers"
          subtitle="Real stories from people who chose RGK for their journeys."
        />

        <div className="mt-14 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 sm:p-12 shadow-elevated border border-border relative"
            >
              <Quote className="absolute top-6 right-6 h-12 w-12 text-primary/10" />

              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-cta text-cta" />
                ))}
              </div>

              <p className="mt-5 font-display text-xl sm:text-2xl text-foreground leading-relaxed">
                "{r.text}"
              </p>

              <div className="mt-7 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 grid place-items-center text-primary font-display font-bold text-lg">
                  {r.initial}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{r.name}</div>
                  <div className="text-sm text-primary">{r.route}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setI((v) => (v - 1 + reviews.length) % reviews.length)}
              className="h-10 w-10 rounded-full bg-white border border-border grid place-items-center text-foreground hover:bg-primary/5 transition"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Review ${k + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    k === i ? "w-8 bg-primary" : "w-1.5 bg-primary/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setI((v) => (v + 1) % reviews.length)}
              className="h-10 w-10 rounded-full bg-white border border-border grid place-items-center text-foreground hover:bg-primary/5 transition"
              aria-label="Next review"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
