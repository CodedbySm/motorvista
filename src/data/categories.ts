export interface CategoryMetadata {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  href: string;
  image: string;
  accent: string;
  groupLabel: string;
}

export const CATEGORIES: CategoryMetadata[] = [
  {
    slug: "cars",
    title: "Cars",
    shortTitle: "Cars",
    description:
      "Hatchbacks, compact SUVs, and family 5- and 7-seaters with verified engine, safety, dimension, and ex-showroom reference specs.",
    href: "/category/cars",
    image: "/images/cat-cars.jpg",
    accent: "#67DCEB",
    groupLabel: "Four-Wheelers",
  },
  {
    slug: "bikes",
    title: "Bikes",
    shortTitle: "Bikes",
    description:
      "Commuter, sport, and cruiser motorcycles compared by displacement, torque, kerb weight, braking hardware, and fuel capacity.",
    href: "/category/bikes",
    image: "/images/cat-bikes.jpg",
    accent: "#38CDBB",
    groupLabel: "Two-Wheelers",
  },
  {
    slug: "scooters",
    title: "Scooters",
    shortTitle: "Scooters",
    description:
      "Urban petrol and electric scooters evaluated for under-seat storage, daily range or mileage, charging specs, and ergonomics.",
    href: "/category/scooters",
    image: "/images/cat-scooters.jpg",
    accent: "#5C9DF5",
    groupLabel: "Urban Mobility",
  },
  {
    slug: "electric-cars",
    title: "Electric Cars",
    shortTitle: "Electric Cars",
    description:
      "Battery-electric passenger cars detailing kWh pack size, CCS2 DC fast-charging times, MIDC/ARAI range, and battery warranty.",
    href: "/category/electric-cars",
    image: "/images/cat-ev.jpg",
    accent: "#67DCEB",
    groupLabel: "Zero-Emission EV",
  },
  {
    slug: "electric-bikes",
    title: "Electric Bikes",
    shortTitle: "Electric Bikes",
    description:
      "Electric motorcycles covering high-voltage packs, peak motor output, traction control, and charging connector details.",
    href: "/category/electric-bikes",
    image: "/images/cat-ev-bike.svg",
    accent: "#38CDBB",
    groupLabel: "Electric Two-Wheelers",
  },
  {
    slug: "hybrid-vehicles",
    title: "Hybrid Vehicles",
    shortTitle: "Hybrid Vehicles",
    description:
      "Self-charging strong-hybrid cars pairing Atkinson-cycle petrol engines with electric drive motors and e-CVT gearboxes.",
    href: "/category/hybrid-vehicles",
    image: "/images/cat-hybrid.svg",
    accent: "#5C9DF5",
    groupLabel: "Electrified ICE",
  },
  {
    slug: "accessories",
    title: "Automobile Accessories",
    shortTitle: "Accessories",
    description:
      "Safety-certified helmets, supercapacitor dashcams, digital tyre inflators, and diagnostic tools explained without marketing hype.",
    href: "/category/accessories",
    image: "/images/cat-accessories.svg",
    accent: "#67DCEB",
    groupLabel: "Gear & Safety",
  },
  {
    slug: "auto-technology",
    title: "Auto Technology",
    shortTitle: "Auto Tech",
    description:
      "Clear technical explainers on engines, EV batteries, hybrid drivetrains, ADAS, ABS, EBD, airbags, and Bharat NCAP ratings.",
    href: "/auto-technology",
    image: "/images/cat-autotech.svg",
    accent: "#38CDBB",
    groupLabel: "Engineering Hub",
  },
];
