import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="py-20 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 p-8 sm:p-14 lg:p-20 text-center"
        >
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />

          <div className="relative">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider border border-primary/20">
              Get started
            </div>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground tracking-tight">
              Ready for your<br className="sm:hidden" />{" "}
              <span className="text-primary">next journey?</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto">
              Book reliable, affordable one-way taxi services today. Instant
              confirmation, no advance payment.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="cta" size="xl">
                <a href="#book">
                  Book Ride
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="tel:+919150367556">
                  <Phone className="h-5 w-5" />
                  +91 91503 67556
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="tel:+919578606586">
                  <Phone className="h-5 w-5" />
                  +91 95786 06586
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
