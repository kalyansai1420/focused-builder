import { motion } from "framer-motion";
import { ArrowRight, Phone, Shield, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingForm } from "./BookingForm";
import heroImg from "@/assets/hero-highway.jpg";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-50/50 opacity-90" />
        <img
          src={heroImg}
          alt="Premium Taxi"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="h-full w-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-foreground"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs sm:text-sm text-foreground/90 mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              24/7 Available · Tamil Nadu & Bengaluru
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight">
              Affordable{" "}
              <span className="text-gradient-cta">one-way taxis</span>
              <br className="hidden sm:block" />
              across Tamil Nadu & Bengaluru
            </h1>

            <p className="mt-6 text-base sm:text-lg text-foreground/80 max-w-xl leading-relaxed">
              Travel comfortably with professional drivers, transparent pricing,
              and zero return-fare charges. Book your intercity ride in seconds.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="cta" size="xl">
                <a href="#book">
                  Book Your Ride
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="tel:+919629416261">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
              {[
                { icon: Shield, label: "Verified", sub: "Drivers" },
                { icon: Star, label: "4.9 / 5", sub: "Customer rating" },
                { icon: MapPin, label: "20+", sub: "Cities covered" },
              ].map((s) => (
                <div key={s.label} className="flex items-start gap-2.5">
                  <s.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-foreground text-sm sm:text-base">{s.label}</div>
                    <div className="text-xs text-foreground/70">{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            id="book"
          >
            <BookingForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
