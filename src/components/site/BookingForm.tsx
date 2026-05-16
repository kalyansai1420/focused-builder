import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Phone, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";

const schema = z.object({
  tripType: z.enum(["oneway", "roundtrip"]),
  pickup: z.string().trim().min(2, "Enter pickup location").max(120),
  drop: z.string().trim().min(2, "Enter drop location").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid phone number"),
});

export function BookingForm() {
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("oneway");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = schema.safeParse({ tripType, pickup, drop, phone });
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Booking request received!", {
        description: "Our team will call you within 2 minutes.",
      });
      const msg = encodeURIComponent(
        `Hi RGK, I'd like to book a ${tripType === "oneway" ? "one-way" : "round-trip"} taxi.\nPickup: ${pickup}\nDrop: ${drop}\nPhone: ${phone}`,
      );
      window.open(`https://wa.me/919629416261?text=${msg}`, "_blank");
    }, 900);
  }

  return (
    <div className="relative">
      <div className="absolute -inset-1 bg-primary opacity-20 blur-2xl rounded-3xl" />
      <motion.form
        onSubmit={handleSubmit}
        className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-elevated border border-border"
      >
        <div className="mb-5">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
            Book your ride
          </h3>
          <p className="text-sm text-foreground/70 mt-1">
            Get instant confirmation on WhatsApp
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-muted border border-border mb-5 w-full">
          {[
            { v: "oneway", label: "One Way" },
            { v: "roundtrip", label: "Round Trip" },
          ].map((opt) => (
            <button
              key={opt.v}
              type="button"
              onClick={() => setTripType(opt.v as "oneway" | "roundtrip")}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tripType === opt.v
                  ? "bg-white text-foreground shadow-sm"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <Field
            icon={<MapPin className="h-4 w-4" />}
            placeholder="Pickup location (e.g. Chennai)"
            value={pickup}
            onChange={setPickup}
            maxLength={120}
          />
          <Field
            icon={<Navigation className="h-4 w-4" />}
            placeholder="Drop location (e.g. Bengaluru)"
            value={drop}
            onChange={setDrop}
            maxLength={120}
          />
          <Field
            icon={<Phone className="h-4 w-4" />}
            placeholder="Phone number"
            type="tel"
            value={phone}
            onChange={setPhone}
            maxLength={15}
          />
        </div>

        <Button
          type="submit"
          variant="cta"
          size="xl"
          disabled={loading}
          className="w-full mt-5"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending request…
            </>
          ) : (
            <>
              Get Instant Quote
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </Button>

        <p className="text-[11px] text-foreground/60 mt-3 text-center">
          No advance payment · Free cancellation
        </p>
      </motion.form>
    </div>
  );
}

function Field({
  icon,
  ...props
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  maxLength?: number;
}) {
  return (
    <div className="group relative">
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
        {icon}
      </div>
      <input
        type={props.type ?? "text"}
        placeholder={props.placeholder}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        maxLength={props.maxLength}
        className="w-full h-12 pl-10 pr-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
      />
    </div>
  );
}
