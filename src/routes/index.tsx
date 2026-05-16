import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Fleet } from "@/components/site/Fleet";
import { Routes as RoutesSection } from "@/components/site/Routes";
import { Services } from "@/components/site/Services";
import { Pricing } from "@/components/site/Pricing";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBanner } from "@/components/site/CtaBanner";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "RGK Taxi Booking — Affordable One-Way Taxi Across Tamil Nadu & Bengaluru" },
      {
        name: "description",
        content:
          "Book one-way and round-trip taxis across Tamil Nadu, Bengaluru and Puducherry. Transparent pricing from ₹14/km, verified drivers, 24/7 support. No return fare charges.",
      },
      { property: "og:title", content: "RGK Taxi Booking — One-Way Taxi Across Tamil Nadu & Bengaluru" },
      { property: "og:description", content: "Affordable one-way and round-trip taxis with professional drivers and transparent pricing." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "RGK Taxi Booking" },
      { name: "twitter:description", content: "Affordable one-way taxi services across Tamil Nadu & Bengaluru." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TaxiService",
          name: "RGK Taxi Booking",
          telephone: "+91-9629416261",
          email: "rgktaxibooking@gmail.com",
          areaServed: ["Tamil Nadu", "Bengaluru", "Puducherry"],
          serviceType: ["One-way taxi", "Round-trip taxi", "Outstation cab"],
          priceRange: "₹₹",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "1280",
          },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Fleet />
        <RoutesSection />
        <Services />
        <Pricing />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
