/**
 * Centralized site identity, configurable owner/contact fields, and navigation configuration for MotorVista.
 * Replace placeholder owner/domain fields before public production launch.
 */

export const siteConfig = {
  name: "MotorVista",
  tagline: "Explore Every Ride.",
  description:
    "MotorVista is an independent Indian automobile information, specification research, comparison, and buying guide platform covering cars, bikes, scooters, electric vehicles, hybrids, accessories, and automotive technology.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://motorvista.example.com",
  locale: "en_IN",
  primaryMarket: "India",
  currency: {
    code: "INR",
    symbol: "₹",
  },
  // Owner & Legal Configuration — replace placeholders before production launch
  owner: {
    legalEntityName: "[Owner / Legal Entity Name — Configure Before Launch]",
    editorialTeamName: "MotorVista Editorial & Research Desk",
    jurisdiction: "[India — Configure State / City Jurisdiction Before Launch]",
    generalEmail: "contact@motorvista-placeholder.example",
    correctionsEmail: "corrections@motorvista-placeholder.example",
    businessEmail: "business@motorvista-placeholder.example",
    advertisingEmail: "advertising@motorvista-placeholder.example",
    privacyEmail: "privacy@motorvista-placeholder.example",
    accessibilityEmail: "accessibility@motorvista-placeholder.example",
    copyrightEmail: "copyright@motorvista-placeholder.example",
    mailingAddress: "[Registered / Business Mailing Address — Configure Before Launch]",
    lastLegalReviewDate: "2026-12-19",
    requiresLegalReviewNotice:
      "Notice: Owner identity and contact details below are configurable placeholders. Insert verified entity details and obtain qualified legal review (including India DPDP Act 2023 and applicable consumer/advertising laws) prior to public launch.",
  },
  // Affiliate disclosure flag: MotorVista does NOT currently use affiliate links.
  hasAffiliateLinks: false,
} as const;
