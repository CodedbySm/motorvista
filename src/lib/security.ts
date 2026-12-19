/**
 * Security, formatting, and validation helpers for MotorVista.
 */

/**
 * Safely serialize structured data for <script type="application/ld+json">
 * by escaping characters that could terminate the script element or trigger XSS.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Validate external URLs to strictly allow http/https protocols.
 */
export function sanitizeExternalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return "#";
  } catch {
    return "#";
  }
}

/**
 * Format INR currency using the Indian numbering system (e.g., ₹8,49,000).
 */
export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return "Price unavailable";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/**
 * Format INR price ranges concisely in Lakh or exact INR.
 */
export function formatINRRange(min: number, max?: number): string {
  if (!Number.isFinite(min) || min <= 0) return "Verify with dealer";
  const formatCompact = (n: number) => {
    if (n >= 10000000) {
      return `₹${(n / 10000000).toFixed(2)} Cr`;
    }
    if (n >= 100000) {
      return `₹${(n / 100000).toFixed(2)} Lakh`;
    }
    return formatINR(n);
  };
  if (!max || max <= min) {
    return formatCompact(min);
  }
  return `${formatCompact(min)} – ${formatCompact(max)}`;
}

/**
 * Clamp user numeric inputs safely in client calculators.
 */
export function clampNumber(
  value: number,
  min: number,
  max: number,
  fallback: number
): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

/**
 * Build a length-bounded mailto URL safely without injecting raw newlines/control chars.
 */
export function buildSafeMailto(
  email: string,
  subject: string,
  body: string
): string {
  const cleanEmail = email.replace(/[^\w.@+-]/g, "").slice(0, 120);
  const cleanSubject = subject.replace(/[\r\n]+/g, " ").trim().slice(0, 160);
  const cleanBody = body.replace(/\r/g, "").trim().slice(0, 1500);
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(cleanBody)}`;
}
