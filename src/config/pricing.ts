export type VehicleType = 'sedan' | 'suv' | 'innova';
export type TripType = 'oneway' | 'roundtrip';

export const VEHICLE_RATES: Record<VehicleType, Record<TripType, number>> = {
  sedan: { oneway: 14, roundtrip: 13 },
  suv: { oneway: 19, roundtrip: 18 },
  innova: { oneway: 23, roundtrip: 21 },
};

export const VEHICLE_NAMES: Record<VehicleType, string> = {
  sedan: "Sedan",
  suv: "SUV",
  innova: "Innova Crysta",
};
