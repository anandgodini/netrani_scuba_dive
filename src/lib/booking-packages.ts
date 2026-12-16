export interface BookingPackageOption {
  value: string;
  label: string;
  priceInr: number;
}

export const BOOKING_PACKAGES: readonly BookingPackageOption[] = [
  {
    value: "Intro Scuba Try Dive - ₹1,999",
    label: "Intro Scuba Try Dive (5–8m Shallow Reef) — ₹1,999 / person",
    priceInr: 1999,
  },
  {
    value: "Netrani Scuba Diving Package - ₹3,500",
    label: "Netrani Island Deep Reef Dive — ₹3,500 / person",
    priceInr: 3500,
  },
  {
    value: "VIP Extended Experience - ₹4,500",
    label: "VIP Extended Experience (Extended Deep Dive) — ₹4,500 / person",
    priceInr: 4500,
  },
] as const;

const APPROVED_PACKAGE_VALUES = new Set<string>(
  BOOKING_PACKAGES.map((pkg) => pkg.value)
);

/**
 * Strictly validates that a submitted package matches one of the three
 * approved online-bookable scuba packages (excluding enquiry-only passes
 * such as the ₹1,500 Non-Diver Boat Pass and arbitrary client prices).
 */
export function isValidBookingPackage(value: unknown): value is string {
  return typeof value === "string" && APPROVED_PACKAGE_VALUES.has(value.trim());
}
