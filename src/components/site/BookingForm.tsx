import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Phone, Loader2, ArrowRight, Car, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { VEHICLE_NAMES, VehicleType, TripType } from "@/config/pricing";

const CITIES = [
  "Chennai", "Coimbatore", "Madurai", "Salem", "Trichy", "Tirunelveli", "Erode", 
  "Vellore", "Thanjavur", "Thoothukudi", "Kanyakumari", "Dindigul", "Karur", 
  "Namakkal", "Dharmapuri", "Krishnagiri", "Cuddalore", "Nagapattinam", "Sivaganga", 
  "Virudhunagar", "Theni", "Pudukkottai", "Perambalur", "Ariyalur", "Kallakurichi", 
  "Chengalpattu", "Kanchipuram", "Tiruvallur", "Ranipet", "Tirupathur", "Tiruvannamalai", 
  "Viluppuram", "Tiruvarur", "Mayiladuthurai", "Tenkasi", "Tiruppur", "Nilgiris", 
  "Rameswaram", "Kodaikanal", "Kumbakonam", "Bengaluru", "Puducherry"
];

const schema = z.object({
  tripType: z.enum(["oneway", "roundtrip"]),
  vehicle: z.enum(["sedan", "suv", "innova"]),
  pickup: z.string().trim().min(2, "Enter pickup location").max(120),
  drop: z.string().trim().min(2, "Enter drop location").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid phone number"),
});

export function BookingForm() {
  const [tripType, setTripType] = useState<TripType>("oneway");
  const [vehicle, setVehicle] = useState<VehicleType>("sedan");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [phone, setPhone] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = schema.safeParse({ tripType, vehicle, pickup, drop, phone });
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Booking request received!", {
        description: "Our team will call you within 2 minutes.",
      });
      
      const msg = `Hi, I'd like to book a taxi.\nTrip: ${tripType === "oneway" ? "One-Way" : "Round-Trip"}\nVehicle: ${VEHICLE_NAMES[vehicle]}\nFrom: ${pickup}\nTo: ${drop}\nPhone: ${phone}`;

      window.open(`https://wa.me/919150367556?text=${encodeURIComponent(msg)}`, "_blank");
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
              onClick={() => setTripType(opt.v as TripType)}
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
          <LocationField
            icon={<MapPin className="h-4 w-4" />}
            placeholder="Pickup location (e.g. Chennai)"
            value={pickup}
            onChange={setPickup}
          />
          <LocationField
            icon={<Navigation className="h-4 w-4" />}
            placeholder="Drop location (e.g. Bengaluru)"
            value={drop}
            onChange={setDrop}
          />
          
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary pointer-events-none z-10">
              <Car className="h-4 w-4" />
            </div>
            <select
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value as VehicleType)}
              className="relative z-0 w-full h-12 pl-10 pr-10 rounded-xl bg-background border border-border text-foreground text-sm focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all appearance-none cursor-pointer"
            >
              <option value="sedan">Sedan</option>
              <option value="suv">SUV</option>
              <option value="innova">Innova Crysta</option>
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10">
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>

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
          disabled={isSubmitting || pickup.length < 2 || drop.length < 2}
          className="w-full mt-5"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending request…
            </>
          ) : (
            <>
              Book Your Ride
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

function LocationField({
  icon,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filteredCities = CITIES.filter(city => 
    city.toLowerCase().includes(value.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={wrapperRef}>
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary pointer-events-none z-10">
        {icon}
      </div>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        className={`relative z-0 w-full h-12 pl-10 pr-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all ${
          isOpen && filteredCities.length > 0 ? "rounded-b-none border-b-0 focus:ring-0" : ""
        }`}
      />
      
      {isOpen && filteredCities.length > 0 && (
        <div className="absolute top-[calc(100%-1px)] left-0 right-0 bg-white border border-border rounded-b-xl shadow-xl z-50 overflow-hidden">
          <div className="max-h-[240px] overflow-y-auto">
            {filteredCities.map((city) => (
              <div 
                key={city} 
                className="flex items-start gap-3 p-3 hover:bg-muted cursor-pointer border-b border-border/50 last:border-b-0 transition-colors"
                onClick={() => {
                  onChange(city);
                  setIsOpen(false);
                }}
              >
                <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-medium text-foreground truncate">{city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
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
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary pointer-events-none z-10">
        {icon}
      </div>
      <input
        type={props.type ?? "text"}
        placeholder={props.placeholder}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        maxLength={props.maxLength}
        className="relative z-0 w-full h-12 pl-10 pr-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
      />
    </div>
  );
}
