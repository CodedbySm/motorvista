/**
 * Centralized TypeScript data schemas for MotorVista.
 * Supports category-specific vehicle layouts without displaying irrelevant fields.
 */

export type VehicleCategorySlug =
  | "cars"
  | "bikes"
  | "scooters"
  | "electric-cars"
  | "electric-bikes"
  | "hybrid-vehicles";

export type CompareGroup = "car" | "bike" | "scooter" | "ev" | "hybrid";

export interface VariantPrice {
  name: string;
  fuelOrPowertrain: string;
  transmission: string;
  exShowroomINR: number | null;
  priceNote?: string;
}

export interface SpecRow {
  label: string;
  value: string;
  note?: string;
}

export interface VehicleBase {
  id: string;
  slug: string;
  name: string;
  brandId: string;
  brandName: string;
  model: string;
  category: VehicleCategorySlug;
  compareGroup: CompareGroup;
  bodyType: string;
  modelYear: number;
  launchDate: string;
  image: string;
  galleryImages?: string[];
  trending?: boolean;
  overview: string;
  priceMinINR: number | null;
  priceMaxINR: number | null;
  priceBasis: string;
  variants: VariantPrice[];
  /** Claimed vs Tested differentiation */
  claimedEfficiencyLabel: string;
  claimedEfficiencyValue: string;
  /** Numeric value for filtering/calculators (km/l or km range) */
  efficiencyNumeric: number | null;
  testedEfficiencyValue: string;
  /** Key specs shown on cards */
  cardHighlights: { label: string; value: string }[];
  /** Editorial commentary — strictly separated from manufacturer specs */
  editorialPros: string[];
  editorialCons: string[];
  ownershipConsiderations: string[];
  suitableUsers: string[];
  similarVehicleIds: string[];
  officialReferenceUrl: string;
  officialReferenceLabel: string;
  lastVerifiedDate: string;
}

export interface CarVehicle extends VehicleBase {
  category: "cars";
  specs: {
    engine: string;
    fuelType: string;
    transmission: string;
    power: string;
    torque: string;
    claimedMileage: string;
    testedMileage: string;
    dimensions: string;
    seatingCapacity: number;
    bootCapacity: string;
    safetyFeatures: string;
    airbags: string;
    infotainment: string;
    warranty: string;
  };
}

export interface BikeVehicle extends VehicleBase {
  category: "bikes";
  specs: {
    engineDisplacement: string;
    engineType: string;
    power: string;
    torque: string;
    transmission: string;
    claimedMileage: string;
    testedMileage: string;
    fuelTankCapacity: string;
    weight: string;
    brakes: string;
    suspension: string;
    tyres: string;
    safetyFeatures: string;
  };
}

export interface ScooterVehicle extends VehicleBase {
  category: "scooters";
  powertrainKind: "Petrol" | "Electric";
  specs: {
    powertrainType: "Petrol" | "Electric";
    engineOrMotor: string;
    claimedMileageOrRange: string;
    testedMileageOrRange: string;
    batteryCapacity?: string;
    chargingInformation?: string;
    fuelTankCapacity?: string;
    storage: string;
    weight: string;
    brakes: string;
    features: string;
    warranty: string;
  };
}

export interface ElectricVehicle extends VehicleBase {
  category: "electric-cars" | "electric-bikes";
  specs: {
    batteryCapacity: string;
    motorPower: string;
    claimedRange: string;
    testedRange: string;
    chargingTime: string;
    chargingConnector: string;
    chargingOptions: string;
    batteryWarranty: string;
    vehicleWarranty: string;
    ownershipInformation: string;
    energyConsumptionKwhPer100Km?: number;
    seatingCapacity?: number;
    safetyFeatures: string;
  };
}

export interface HybridVehicle extends VehicleBase {
  category: "hybrid-vehicles";
  specs: {
    hybridType: string;
    engine: string;
    electricMotor: string;
    combinedPower: string;
    battery: string;
    transmission: string;
    fuelEfficiency: string;
    testedEfficiency: string;
    drivingModes: string;
    seatingCapacity: number;
    safetyFeatures: string;
    warranty: string;
  };
}

export type VehicleRecord =
  | CarVehicle
  | BikeVehicle
  | ScooterVehicle
  | ElectricVehicle
  | HybridVehicle;

export interface AccessoryItem {
  id: string;
  name: string;
  category: string;
  compatibility: string;
  referencePriceINR: string;
  overview: string;
  keySpecifications: SpecRow[];
  safetyAndComplianceNote: string;
  buyingChecklist: string[];
  image: string;
  lastVerifiedDate: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  countryOfOrigin: string;
  indiaPresence: string;
  categories: string[];
  officialWebsite: string;
}

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  diagramType?:
    | "ice-four-stroke"
    | "ev-powertrain"
    | "hybrid-series-parallel"
    | "abs-ebd-flow"
    | "reg-braking"
    | "dashboard-lights";
}

export interface GuideRecord {
  slug: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  publishedDate: string;
  lastUpdated: string;
  image: string;
  sections: EditorialSection[];
  examples: string[];
  keyTakeaways: string[];
  sources: { label: string; url: string }[];
  relatedGuideSlugs: string[];
}

export interface TechTopic {
  slug: string;
  title: string;
  domain: string;
  summary: string;
  publishedDate: string;
  lastUpdated: string;
  image?: string;
  sections: EditorialSection[];
  keyTakeaways: string[];
  sources: { label: string; url: string }[];
}

export interface MaintenanceTopic {
  slug: string;
  title: string;
  appliesTo: string;
  summary: string;
  safetyPrecaution: string;
  publishedDate: string;
  lastUpdated: string;
  sections: EditorialSection[];
  checklist: string[];
  sources: { label: string; url: string }[];
}

export interface UpdateArticle {
  slug: string;
  headline: string;
  category:
    | "New Launches"
    | "Manufacturer Announcements"
    | "EV Developments"
    | "Auto Technology"
    | "Safety Developments"
    | "Industry News";
  summary: string;
  publishedDate: string;
  eventDate: string;
  lastUpdated: string;
  image: string;
  factualReport: string[];
  editorialContext: string;
  sourceName: string;
  sourceUrl: string;
}
