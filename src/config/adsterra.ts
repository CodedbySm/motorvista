/**
 * Centralized Adsterra Advertisement Configuration for MotorVista.
 *
 * IMPORTANT:
 * - Built exclusively for MotorVista from scratch.
 * - Do NOT reuse publisher codes, zone IDs, or script URLs from any other website.
 * - Keep `previewMode: true` and empty `zoneId`/`scriptSrc` until MotorVista is
 *   separately approved by Adsterra and unique zone scripts are issued.
 * - Never duplicate a single zone script across multiple placements unless
 *   Adsterra explicitly permits it.
 */

export type AdFormat =
  | "728x90"
  | "468x60"
  | "320x50"
  | "300x250"
  | "160x300"
  | "160x600"
  | "native-banner"
  | "popunder"
  | "social-bar";

export type AdVisibility = "desktop" | "mobile" | "both";

export interface AdPlacementConfig {
  id: string;
  label: string;
  location: string;
  format: AdFormat;
  width: number | null;
  height: number | null;
  enabled: boolean;
  visibility: AdVisibility;
  /** Unique Adsterra Zone / Placement ID issued specifically for MotorVista */
  zoneId: string;
  /** Full Adsterra script src URL for this specific placement */
  scriptSrc: string;
  /** Optional Native Banner container ID (e.g. "container-xxxxxxxx") */
  containerId?: string;
}

export interface AdsterraSettings {
  /** Master kill-switch across the entire MotorVista website */
  masterEnabled: boolean;
  /**
   * When true, renders clearly labeled reserved placement boxes showing Format,
   * Dimensions, and Placement ID (never fake ads or artificial clicks).
   * Switch to false only after inserting valid MotorVista Adsterra codes.
   */
  previewMode: boolean;
  /**
   * Require user advertising consent before loading third-party ad scripts.
   */
  respectConsent: boolean;
  placements: Record<string, AdPlacementConfig>;
}

export const adsterraConfig: AdsterraSettings = {
  masterEnabled: true,
  previewMode: true,
  respectConsent: true,

  placements: {
    // =========================================================================
    // HOMEPAGE PLACEMENTS
    // =========================================================================
    "mv-home-top-728x90": {
      id: "mv-home-top-728x90",
      label: "Homepage Top Leaderboard",
      location: "Homepage — Below Header",
      format: "728x90",
      width: 728,
      height: 90,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-home-top-320x50": {
      id: "mv-home-top-320x50",
      label: "Homepage Mobile Top Banner",
      location: "Homepage — Below Header (Mobile)",
      format: "320x50",
      width: 320,
      height: 50,
      enabled: true,
      visibility: "mobile",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-home-native-categories": {
      id: "mv-home-native-categories",
      label: "Homepage Native Banner (Post-Categories)",
      location: "Homepage — After Vehicle Categories",
      format: "native-banner",
      width: null,
      height: null,
      enabled: true,
      visibility: "both",
      zoneId: "",
      scriptSrc: "",
      containerId: "",
    },
    "mv-home-mid-468x60": {
      id: "mv-home-mid-468x60",
      label: "Homepage Mid Editorial Banner",
      location: "Homepage — Between Editorial Sections",
      format: "468x60",
      width: 468,
      height: 60,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-home-sidebar-300x250": {
      id: "mv-home-sidebar-300x250",
      label: "Homepage Desktop Sidebar Rectangle",
      location: "Homepage — Desktop Sidebar",
      format: "300x250",
      width: 300,
      height: 250,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-home-native-articles": {
      id: "mv-home-native-articles",
      label: "Homepage Native Banner (Article Groups)",
      location: "Homepage — Between Article Groups",
      format: "native-banner",
      width: null,
      height: null,
      enabled: true,
      visibility: "both",
      zoneId: "",
      scriptSrc: "",
      containerId: "",
    },
    "mv-home-footer-728x90": {
      id: "mv-home-footer-728x90",
      label: "Homepage Footer Leaderboard",
      location: "Homepage — Near Footer",
      format: "728x90",
      width: 728,
      height: 90,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-home-footer-320x50": {
      id: "mv-home-footer-320x50",
      label: "Homepage Mobile Footer Banner",
      location: "Homepage — Near Footer (Mobile)",
      format: "320x50",
      width: 320,
      height: 50,
      enabled: true,
      visibility: "mobile",
      zoneId: "",
      scriptSrc: "",
    },

    // =========================================================================
    // VEHICLE CATEGORY PAGE PLACEMENTS
    // =========================================================================
    "mv-category-top-728x90": {
      id: "mv-category-top-728x90",
      label: "Category Top Leaderboard",
      location: "Vehicle Category Pages — Near Top",
      format: "728x90",
      width: 728,
      height: 90,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-category-top-320x50": {
      id: "mv-category-top-320x50",
      label: "Category Mobile Top Banner",
      location: "Vehicle Category Pages — Near Top (Mobile)",
      format: "320x50",
      width: 320,
      height: 50,
      enabled: true,
      visibility: "mobile",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-category-sidebar-300x250": {
      id: "mv-category-sidebar-300x250",
      label: "Category Desktop Sidebar 300x250",
      location: "Vehicle Category Pages — Desktop Sidebar",
      format: "300x250",
      width: 300,
      height: 250,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-category-sidebar-160x600": {
      id: "mv-category-sidebar-160x600",
      label: "Category Desktop Sidebar Skyscraper",
      location: "Vehicle Category Pages — Desktop Sidebar Tall",
      format: "160x600",
      width: 160,
      height: 600,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-category-native-grid": {
      id: "mv-category-native-grid",
      label: "Category Native Banner",
      location: "Vehicle Category Pages — Between Product Groups",
      format: "native-banner",
      width: null,
      height: null,
      enabled: true,
      visibility: "both",
      zoneId: "",
      scriptSrc: "",
      containerId: "",
    },

    // =========================================================================
    // VEHICLE DETAIL PAGE PLACEMENTS
    // =========================================================================
    "mv-vehicle-overview-468x60": {
      id: "mv-vehicle-overview-468x60",
      label: "Vehicle Detail Overview Banner",
      location: "Vehicle Detail Pages — After Overview",
      format: "468x60",
      width: 468,
      height: 60,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-vehicle-overview-320x50": {
      id: "mv-vehicle-overview-320x50",
      label: "Vehicle Detail Mobile Banner",
      location: "Vehicle Detail Pages — After Overview (Mobile)",
      format: "320x50",
      width: 320,
      height: 50,
      enabled: true,
      visibility: "mobile",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-vehicle-sidebar-300x250": {
      id: "mv-vehicle-sidebar-300x250",
      label: "Vehicle Detail Sidebar 300x250",
      location: "Vehicle Detail Pages — Desktop Sidebar",
      format: "300x250",
      width: 300,
      height: 250,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-vehicle-sidebar-160x300": {
      id: "mv-vehicle-sidebar-160x300",
      label: "Vehicle Detail Sidebar 160x300",
      location: "Vehicle Detail Pages — Desktop Sidebar Lower",
      format: "160x300",
      width: 160,
      height: 300,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-vehicle-native-sections": {
      id: "mv-vehicle-native-sections",
      label: "Vehicle Detail Native Banner",
      location: "Vehicle Detail Pages — Between Content Sections",
      format: "native-banner",
      width: null,
      height: null,
      enabled: true,
      visibility: "both",
      zoneId: "",
      scriptSrc: "",
      containerId: "",
    },

    // =========================================================================
    // BUYING GUIDES, TECHNOLOGY, MAINTENANCE & UPDATES PLACEMENTS
    // =========================================================================
    "mv-guides-top-728x90": {
      id: "mv-guides-top-728x90",
      label: "Buying Guides Top Leaderboard",
      location: "Buying Guides & Editorial — Near Beginning",
      format: "728x90",
      width: 728,
      height: 90,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-guides-top-320x50": {
      id: "mv-guides-top-320x50",
      label: "Buying Guides Mobile Top Banner",
      location: "Buying Guides & Editorial — Mobile Top",
      format: "320x50",
      width: 320,
      height: 50,
      enabled: true,
      visibility: "mobile",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-guides-sidebar-300x250": {
      id: "mv-guides-sidebar-300x250",
      label: "Buying Guides Sidebar 300x250",
      location: "Buying Guides & Editorial — Desktop Sidebar",
      format: "300x250",
      width: 300,
      height: 250,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-guides-sidebar-160x600": {
      id: "mv-guides-sidebar-160x600",
      label: "Buying Guides Sidebar 160x600",
      location: "Buying Guides & Editorial — Desktop Sidebar Tall",
      format: "160x600",
      width: 160,
      height: 600,
      enabled: true,
      visibility: "desktop",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-guides-native-inline": {
      id: "mv-guides-native-inline",
      label: "Buying Guides Inline Native Banner",
      location: "Buying Guides & Editorial — Between Content Sections",
      format: "native-banner",
      width: null,
      height: null,
      enabled: true,
      visibility: "both",
      zoneId: "",
      scriptSrc: "",
      containerId: "",
    },

    // =========================================================================
    // GLOBAL PUBLISHER SCRIPTS (POPUNDER & SOCIAL BAR)
    // =========================================================================
    "mv-global-popunder": {
      id: "mv-global-popunder",
      label: "Global Popunder Script",
      location: "Global Document Integration — Non-visual",
      format: "popunder",
      width: null,
      height: null,
      enabled: false, // Enable only after valid MotorVista publisher scriptSrc is set
      visibility: "both",
      zoneId: "",
      scriptSrc: "",
    },
    "mv-global-social-bar": {
      id: "mv-global-social-bar",
      label: "Global Social Bar Script",
      location: "Global Document Integration — Non-visual",
      format: "social-bar",
      width: null,
      height: null,
      enabled: false, // Enable only after valid MotorVista publisher scriptSrc is set
      visibility: "both",
      zoneId: "",
      scriptSrc: "",
    },
  },
};

export function isValidScriptUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isLiveAdReady(placement: AdPlacementConfig): boolean {
  return (
    adsterraConfig.masterEnabled &&
    placement.enabled &&
    !adsterraConfig.previewMode &&
    Boolean(placement.zoneId.trim()) &&
    isValidScriptUrl(placement.scriptSrc)
  );
}
