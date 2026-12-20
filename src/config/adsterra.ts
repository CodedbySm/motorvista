/**
 * Centralized Adsterra Publisher Configuration for MotorVista ONLY.
 *
 * All 9 publisher scripts, keys, and container IDs below are dedicated
 * exclusively to MotorVista. Do NOT alter supplied keys, container IDs, or URLs.
 *
 * Development Mode (localhost / 127.0.0.1 / unconfigured host):
 *   Renders labeled placeholders showing Format, Dimensions, Placement Name,
 *   and Publisher Key without injecting live publisher scripts.
 *
 * Production Mode:
 *   Add your custom MotorVista domain (e.g. "motorvista.in", "www.motorvista.in")
 *   to `productionHostnames` or set NEXT_PUBLIC_ADSTERRA_HOST at build time.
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

export type AdVisibility = "desktop" | "tablet-desktop" | "mobile" | "both";

export interface AdUnitDefinition {
  unitId: string;
  format: AdFormat;
  publisherKey: string;
  scriptSrc: string;
  width: number | null;
  height: number | null;
  containerId?: string;
}

export interface AdPlacementConfig {
  id: string;
  label: string;
  location: string;
  unitId: keyof typeof ADSTERRA_UNITS;
  format: AdFormat;
  width: number | null;
  height: number | null;
  visibility: AdVisibility;
  enabled: boolean;
}

const envHost = (process.env.NEXT_PUBLIC_ADSTERRA_HOST || "").trim().toLowerCase();

export const ADSTERRA_UNITS = {
  popunder: {
    unitId: "popunder",
    format: "popunder" as const,
    publisherKey: "5aa6737a68b4fb90e09a400f99cbd313",
    scriptSrc: "https://abscloud.org/1/5aa6737a68b4fb90e09a400f99cbd313",
    width: null,
    height: null,
  },
  nativeBanner: {
    unitId: "nativeBanner",
    format: "native-banner" as const,
    publisherKey: "1b246817c93f0bf6bdd4212a5fc8505f",
    scriptSrc: "https://bauval.org/21/1b246817c93f0bf6bdd4212a5fc8505f",
    width: null,
    height: null,
    containerId: "container-1b246817c93f0bf6bdd4212a5fc8505f",
  },
  socialBar: {
    unitId: "socialBar",
    format: "social-bar" as const,
    publisherKey: "aa0d0f8df64e8d1eb7a6243495c78e54",
    scriptSrc: "https://bauval.org/14/aa0d0f8df64e8d1eb7a6243495c78e54",
    width: null,
    height: null,
  },
  banner468x60: {
    unitId: "banner468x60",
    format: "468x60" as const,
    publisherKey: "431e4837e15253476e68085c97dbd3f3",
    scriptSrc: "https://bauval.org/22/431e4837e15253476e68085c97dbd3f3",
    width: 468,
    height: 60,
  },
  banner300x250: {
    unitId: "banner300x250",
    format: "300x250" as const,
    publisherKey: "fdddb104e6f6a8901c724099bcc0a1d5",
    scriptSrc: "https://bauval.org/22/fdddb104e6f6a8901c724099bcc0a1d5",
    width: 300,
    height: 250,
  },
  banner160x600: {
    unitId: "banner160x600",
    format: "160x600" as const,
    publisherKey: "13a29d927443b8a91402a08206282595",
    scriptSrc: "https://bauval.org/22/13a29d927443b8a91402a08206282595",
    width: 160,
    height: 600,
  },
  banner160x300: {
    unitId: "banner160x300",
    format: "160x300" as const,
    publisherKey: "5938250ea2932eab741742cd2907f645",
    scriptSrc: "https://bauval.org/22/5938250ea2932eab741742cd2907f645",
    width: 160,
    height: 300,
  },
  banner320x50: {
    unitId: "banner320x50",
    format: "320x50" as const,
    publisherKey: "0480447680342c54039d8fc6ed299451",
    scriptSrc: "https://bauval.org/22/0480447680342c54039d8fc6ed299451",
    width: 320,
    height: 50,
  },
  banner728x90: {
    unitId: "banner728x90",
    format: "728x90" as const,
    publisherKey: "c8bf59c75d8d777cd7704e8b557f77ea",
    scriptSrc: "https://bauval.org/22/c8bf59c75d8d777cd7704e8b557f77ea",
    width: 728,
    height: 90,
  },
} satisfies Record<string, AdUnitDefinition>;

export interface AdsterraConfig {
  /** Master kill-switch for all MotorVista ads */
  masterEnabled: boolean;
  /** Keep true to force development placeholders even on production hosts */
  developmentPreview: boolean;
  /** Respect user opt-out / consent preference stored in browser */
  respectConsent: boolean;
  /**
   * When false (default for Indian traffic), ads load immediately on production
   * unless the visitor explicitly selects "Essential Only" to opt out.
   * Set to true if you require strict opt-in before any ad loads.
   */
  requireExplicitOptIn: boolean;
  /**
   * Configured MotorVista production hostnames.
   * Add your custom production domain here (e.g. "motorvista.in", "www.motorvista.in")
   * or supply NEXT_PUBLIC_ADSTERRA_HOST at build time.
   */
  productionHostnames: string[];
  /** Individual format toggles */
  formats: Record<AdFormat, boolean>;
  /** Named placement registry */
  placements: Record<string, AdPlacementConfig>;
}

export const adsterraConfig: AdsterraConfig = {
  masterEnabled: true,
  developmentPreview: false,
  respectConsent: true,
  requireExplicitOptIn: false,
  productionHostnames: [
    "motorvista.ninetailfox77777.workers.dev",
    ...(envHost ? [envHost] : []),
  ],
  formats: {
    popunder: true,
    "native-banner": true,
    "social-bar": true,
    "728x90": true,
    "468x60": true,
    "320x50": true,
    "300x250": true,
    "160x600": true,
    "160x300": true,
  },
  placements: {
    // Global Non-Visual Integrations
    "mv-global-popunder": {
      id: "mv-global-popunder",
      label: "Global Popunder",
      location: "Document HEAD (Once per session/page lifecycle)",
      unitId: "popunder",
      format: "popunder",
      width: null,
      height: null,
      visibility: "both",
      enabled: true,
    },
    "mv-global-social-bar": {
      id: "mv-global-social-bar",
      label: "Global Social Bar",
      location: "Before Closing BODY (Once globally)",
      unitId: "socialBar",
      format: "social-bar",
      width: null,
      height: null,
      visibility: "both",
      enabled: true,
    },

    // Homepage Placements (strictly one instance per publisher key per page view)
    "mv-home-top-728x90": {
      id: "mv-home-top-728x90",
      label: "Homepage Top Leaderboard",
      location: "Homepage — Below Navigation, Above Hero",
      unitId: "banner728x90",
      format: "728x90",
      width: 728,
      height: 90,
      visibility: "desktop",
      enabled: true,
    },
    "mv-home-top-320x50": {
      id: "mv-home-top-320x50",
      label: "Homepage Mobile Banner",
      location: "Homepage — Below Navigation (Mobile)",
      unitId: "banner320x50",
      format: "320x50",
      width: 320,
      height: 50,
      visibility: "mobile",
      enabled: true,
    },
    "mv-home-post-categories-468x60": {
      id: "mv-home-post-categories-468x60",
      label: "Homepage Secondary Banner",
      location: "Homepage — Between Vehicle Categories & Trending Vehicles",
      unitId: "banner468x60",
      format: "468x60",
      width: 468,
      height: 60,
      visibility: "tablet-desktop",
      enabled: true,
    },
    "mv-home-native-editorial": {
      id: "mv-home-native-editorial",
      label: "Homepage Native Banner",
      location: "Homepage — Between Trending Vehicles & Latest Auto Information",
      unitId: "nativeBanner",
      format: "native-banner",
      width: null,
      height: null,
      visibility: "both",
      enabled: true,
    },
    "mv-home-sidebar-300x250": {
      id: "mv-home-sidebar-300x250",
      label: "Homepage Desktop Sidebar 300x250",
      location: "Homepage — Beside Latest Automobile Information",
      unitId: "banner300x250",
      format: "300x250",
      width: 300,
      height: 250,
      visibility: "desktop",
      enabled: true,
    },
    "mv-home-sidebar-160x300": {
      id: "mv-home-sidebar-160x300",
      label: "Homepage Secondary Vertical 160x300",
      location: "Homepage — Beside Vehicle Comparisons",
      unitId: "banner160x300",
      format: "160x300",
      width: 160,
      height: 300,
      visibility: "desktop",
      enabled: true,
    },
    "mv-home-sidebar-160x600": {
      id: "mv-home-sidebar-160x600",
      label: "Homepage Desktop Skyscraper 160x600",
      location: "Homepage — Beside Buying Guides",
      unitId: "banner160x600",
      format: "160x600",
      width: 160,
      height: 600,
      visibility: "desktop",
      enabled: true,
    },

    // Category Pages
    "mv-category-top-728x90": {
      id: "mv-category-top-728x90",
      label: "Category Top Leaderboard",
      location: "Category Pages — Near Top",
      unitId: "banner728x90",
      format: "728x90",
      width: 728,
      height: 90,
      visibility: "desktop",
      enabled: true,
    },
    "mv-category-top-320x50": {
      id: "mv-category-top-320x50",
      label: "Category Mobile Banner",
      location: "Category Pages — Mobile Top",
      unitId: "banner320x50",
      format: "320x50",
      width: 320,
      height: 50,
      visibility: "mobile",
      enabled: true,
    },
    "mv-category-sidebar-300x250": {
      id: "mv-category-sidebar-300x250",
      label: "Category Desktop Sidebar 300x250",
      location: "Category Pages — Desktop Sidebar",
      unitId: "banner300x250",
      format: "300x250",
      width: 300,
      height: 250,
      visibility: "desktop",
      enabled: true,
    },
    "mv-category-sidebar-160x600": {
      id: "mv-category-sidebar-160x600",
      label: "Category Desktop Skyscraper 160x600",
      location: "Category Pages — Desktop Sidebar Lower",
      unitId: "banner160x600",
      format: "160x600",
      width: 160,
      height: 600,
      visibility: "desktop",
      enabled: true,
    },
    "mv-category-native-grid": {
      id: "mv-category-native-grid",
      label: "Category Native Banner",
      location: "Category Pages — Between Vehicle Groups",
      unitId: "nativeBanner",
      format: "native-banner",
      width: null,
      height: null,
      visibility: "both",
      enabled: true,
    },

    // Individual Vehicle Detail Pages
    "mv-vehicle-overview-468x60": {
      id: "mv-vehicle-overview-468x60",
      label: "Vehicle Detail Overview Banner",
      location: "Vehicle Detail — After Overview",
      unitId: "banner468x60",
      format: "468x60",
      width: 468,
      height: 60,
      visibility: "tablet-desktop",
      enabled: true,
    },
    "mv-vehicle-overview-320x50": {
      id: "mv-vehicle-overview-320x50",
      label: "Vehicle Detail Mobile Banner",
      location: "Vehicle Detail — After Overview (Mobile)",
      unitId: "banner320x50",
      format: "320x50",
      width: 320,
      height: 50,
      visibility: "mobile",
      enabled: true,
    },
    "mv-vehicle-sidebar-300x250": {
      id: "mv-vehicle-sidebar-300x250",
      label: "Vehicle Detail Sidebar 300x250",
      location: "Vehicle Detail — Desktop Sidebar",
      unitId: "banner300x250",
      format: "300x250",
      width: 300,
      height: 250,
      visibility: "desktop",
      enabled: true,
    },
    "mv-vehicle-sidebar-160x300": {
      id: "mv-vehicle-sidebar-160x300",
      label: "Vehicle Detail Sidebar 160x300",
      location: "Vehicle Detail — Desktop Sidebar Secondary",
      unitId: "banner160x300",
      format: "160x300",
      width: 160,
      height: 300,
      visibility: "desktop",
      enabled: true,
    },
    "mv-vehicle-native-sections": {
      id: "mv-vehicle-native-sections",
      label: "Vehicle Detail Native Banner",
      location: "Vehicle Detail — Between Specs & Editorial Assessment",
      unitId: "nativeBanner",
      format: "native-banner",
      width: null,
      height: null,
      visibility: "both",
      enabled: true,
    },

    // Comparison & Tools Pages
    "mv-compare-top-728x90": {
      id: "mv-compare-top-728x90",
      label: "Comparison Page Leaderboard",
      location: "Compare Page — Top",
      unitId: "banner728x90",
      format: "728x90",
      width: 728,
      height: 90,
      visibility: "desktop",
      enabled: true,
    },
    "mv-compare-top-320x50": {
      id: "mv-compare-top-320x50",
      label: "Comparison Mobile Banner",
      location: "Compare Page — Mobile Top",
      unitId: "banner320x50",
      format: "320x50",
      width: 320,
      height: 50,
      visibility: "mobile",
      enabled: true,
    },
    "mv-compare-sidebar-300x250": {
      id: "mv-compare-sidebar-300x250",
      label: "Comparison Desktop Sidebar 300x250",
      location: "Compare Page — Below/Beside Tool Without Breaking Table",
      unitId: "banner300x250",
      format: "300x250",
      width: 300,
      height: 250,
      visibility: "desktop",
      enabled: true,
    },

    // Buying Guides
    "mv-guides-top-728x90": {
      id: "mv-guides-top-728x90",
      label: "Buying Guides Top Leaderboard",
      location: "Buying Guides — Near Beginning",
      unitId: "banner728x90",
      format: "728x90",
      width: 728,
      height: 90,
      visibility: "desktop",
      enabled: true,
    },
    "mv-guides-top-320x50": {
      id: "mv-guides-top-320x50",
      label: "Buying Guides Mobile Banner",
      location: "Buying Guides — Mobile Top",
      unitId: "banner320x50",
      format: "320x50",
      width: 320,
      height: 50,
      visibility: "mobile",
      enabled: true,
    },
    "mv-guides-sidebar-300x250": {
      id: "mv-guides-sidebar-300x250",
      label: "Buying Guides Sidebar 300x250",
      location: "Buying Guides — Desktop Sidebar",
      unitId: "banner300x250",
      format: "300x250",
      width: 300,
      height: 250,
      visibility: "desktop",
      enabled: true,
    },
    "mv-guides-sidebar-160x600": {
      id: "mv-guides-sidebar-160x600",
      label: "Buying Guides Skyscraper 160x600",
      location: "Buying Guides — Desktop Sidebar Tall",
      unitId: "banner160x600",
      format: "160x600",
      width: 160,
      height: 600,
      visibility: "desktop",
      enabled: true,
    },
    "mv-guides-native-inline": {
      id: "mv-guides-native-inline",
      label: "Buying Guides Native Banner",
      location: "Buying Guides — Between Sections",
      unitId: "nativeBanner",
      format: "native-banner",
      width: null,
      height: null,
      visibility: "both",
      enabled: true,
    },

    // Maintenance, Auto Technology & Updates
    "mv-editorial-top-468x60": {
      id: "mv-editorial-top-468x60",
      label: "Editorial Secondary Banner 468x60",
      location: "Tech / Maintenance / Updates — Near Top",
      unitId: "banner468x60",
      format: "468x60",
      width: 468,
      height: 60,
      visibility: "tablet-desktop",
      enabled: true,
    },
    "mv-editorial-top-320x50": {
      id: "mv-editorial-top-320x50",
      label: "Editorial Mobile Banner 320x50",
      location: "Tech / Maintenance / Updates — Mobile Top",
      unitId: "banner320x50",
      format: "320x50",
      width: 320,
      height: 50,
      visibility: "mobile",
      enabled: true,
    },
    "mv-editorial-sidebar-300x250": {
      id: "mv-editorial-sidebar-300x250",
      label: "Editorial Sidebar 300x250",
      location: "Tech / Maintenance / Updates — Desktop Sidebar",
      unitId: "banner300x250",
      format: "300x250",
      width: 300,
      height: 250,
      visibility: "desktop",
      enabled: true,
    },
    "mv-editorial-sidebar-160x300": {
      id: "mv-editorial-sidebar-160x300",
      label: "Editorial Sidebar 160x300",
      location: "Tech / Maintenance / Updates — Secondary Vertical",
      unitId: "banner160x300",
      format: "160x300",
      width: 160,
      height: 300,
      visibility: "desktop",
      enabled: true,
    },
    "mv-editorial-native-inline": {
      id: "mv-editorial-native-inline",
      label: "Editorial Native Banner",
      location: "Tech / Maintenance / Updates — Between Long Sections",
      unitId: "nativeBanner",
      format: "native-banner",
      width: null,
      height: null,
      visibility: "both",
      enabled: true,
    },
  },
};

export function getUnitForPlacement(placementId: string): {
  placement: AdPlacementConfig;
  unit: AdUnitDefinition;
} | null {
  const placement = adsterraConfig.placements[placementId];
  if (!placement) return null;
  const unit = ADSTERRA_UNITS[placement.unitId];
  if (!unit) return null;
  return { placement, unit };
}

export function isPlacementActive(placementId: string): boolean {
  const resolved = getUnitForPlacement(placementId);
  if (!resolved) return false;
  const { placement } = resolved;
  return (
    adsterraConfig.masterEnabled &&
    adsterraConfig.formats[placement.format] &&
    placement.enabled
  );
}

export function isProductionHostname(hostname: string): boolean {
  if (!hostname) return false;
  const normalized = hostname.trim().toLowerCase();
  return adsterraConfig.productionHostnames.some(
    (allowed) => allowed.trim().toLowerCase() === normalized
  );
}
