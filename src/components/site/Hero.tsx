import { motion } from "framer-motion";
import { ArrowRight, Phone, Shield, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingForm } from "./BookingForm";
import heroImg from "@/assets/hero-highway.jpg";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-navy-deep/40" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-white"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs sm:text-sm text-white/90 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              24/7 Available · Tamil Nadu & Bengaluru
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight">
              Affordable{" "}
              <span className="text-gradient-cta">one-way taxis</span>
              <br className="hidden sm:block" />
              across Tamil Nadu & Bengaluru
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/75 max-w-xl leading-relaxed">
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
              <Button asChild variant="outline-light" size="xl">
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
                  <s.icon className="h-5 w-5 text-teal mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-white text-sm sm:text-base">{s.label}</div>
                    <div className="text-xs text-white/60">{s.sub}</div>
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
