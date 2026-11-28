import { COUNTRIES } from "@/lib/countries";

export const HOST_WHATSAPP_DIGITS = "94714194368";
export const HOST_PHONE_DISPLAY = "+94 71 419 4368";

/**
 * Normalize local or international phone numbers into clean WhatsApp dial digits
 * (e.g., "077 609 1697" -> "94776091697", "+46 70 123 4567" -> "46701234567").
 */
export function normalizeWhatsAppDigits(rawPhone: string, countryName?: string): string {
  const trimmed = (rawPhone || "").trim();
  if (!trimmed) return "";

  const hadPlus = trimmed.startsWith("+");
  let digits = trimmed.replace(/[^0-9]/g, "");
  if (!digits) return "";

  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  } else if (!hadPlus && digits.startsWith("0")) {
    const matchedCountry = countryName
      ? COUNTRIES.find((c) => c.name.toLowerCase() === countryName.toLowerCase())
      : undefined;
    const countryDialDigits = (matchedCountry?.dialCode || "+94").replace(/[^0-9]/g, "") || "94";
    digits = `${countryDialDigits}${digits.slice(1)}`;
  }

  return digits;
}

/**
 * Build a reliable WhatsApp redirect URL using WhatsApp's universal send endpoint
 * so both mobile apps and WhatsApp Web / Desktop open consistently with text prefilled.
 */
export function buildWhatsAppUrl(
  rawPhone: string = HOST_WHATSAPP_DIGITS,
  message?: string,
  countryName?: string
): string {
  const digits = normalizeWhatsAppDigits(rawPhone, countryName) || HOST_WHATSAPP_DIGITS;
  const params = new URLSearchParams({ phone: digits });
  if (message && message.trim()) {
    params.set("text", message.trim());
  }
  return `https://api.whatsapp.com/send?${params.toString()}`;
}

export interface WhatsAppBookingPayload {
  _id?: string;
  customerName: string;
  customerCountry?: string;
  idOrPassport?: string;
  customerPhone: string;
  customerEmail?: string;
  roomName: string;
  checkIn: string | Date;
  checkOut: string | Date;
  nights: number;
  guests: number;
  totalPrice: number;
  status?: string;
  specialRequests?: string;
}

export function formatBookingWhatsAppMessage(booking: WhatsAppBookingPayload): string {
  const refCode = booking._id ? `#DBB-${booking._id.slice(-6).toUpperCase()}` : "Direct Request";
  const formatColomboDate = (val: string | Date) =>
    new Date(val).toLocaleDateString("en-US", {
      timeZone: "Asia/Colombo",
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const statusLabel =
    booking.status === "confirmed" ? "Confirmed" : "Pending Host Approval";

  return [
    `Hello Susantha, I have submitted a booking request at Dawn Breezy Bungalow, Ohiya!`,
    ``,
    `Reference: ${refCode}`,
    `Status: ${statusLabel}`,
    `Guest Name: ${booking.customerName}`,
    booking.customerCountry ? `Country: ${booking.customerCountry}` : "",
    booking.idOrPassport ? `NIC / Passport: ${booking.idOrPassport}` : "",
    `WhatsApp / Phone: ${booking.customerPhone}`,
    booking.customerEmail ? `Email: ${booking.customerEmail}` : "",
    `Accommodation: ${booking.roomName}`,
    `Check-in: ${formatColomboDate(booking.checkIn)}`,
    `Check-out: ${formatColomboDate(booking.checkOut)}`,
    `Stay: ${booking.nights} ${booking.nights === 1 ? "Night" : "Nights"} • ${booking.guests} ${booking.guests === 1 ? "Guest" : "Guests"}`,
    `Total Payable on Arrival: $${booking.totalPrice}`,
    booking.specialRequests ? `Special Requests: ${booking.specialRequests}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}
