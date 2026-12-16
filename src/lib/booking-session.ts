export const CANONICAL_BOOKING_SESSION = "Morning" as const;

export const BOOKING_SESSION_LABEL = "Morning Reporting (08:00–09:00 AM)";

export const BOOKING_RETURN_NOTE =
  "Expected return: approximately 02:30–03:30 PM, subject to conditions.";

/**
 * Strictly validates that a submitted booking session matches the canonical Morning reporting window.
 */
export function isValidBookingSession(
  value: unknown
): value is typeof CANONICAL_BOOKING_SESSION {
  return typeof value === "string" && value.trim() === CANONICAL_BOOKING_SESSION;
}

/**
 * Normalizes legacy ("Day", "Afternoon") or invalid draft session values to the canonical Morning session.
 */
export function normalizeBookingSession(
  value: unknown
): typeof CANONICAL_BOOKING_SESSION {
  return isValidBookingSession(value)
    ? CANONICAL_BOOKING_SESSION
    : CANONICAL_BOOKING_SESSION;
}

/**
 * Maps a booking session value to its consistent customer-facing schedule description.
 */
export function formatBookingSessionLabel(value?: string | null): string {
  if (isValidBookingSession(value)) {
    return BOOKING_SESSION_LABEL;
  }
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed || BOOKING_SESSION_LABEL;
}
