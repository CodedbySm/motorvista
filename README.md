# MotorVista — Explore Every Ride.

Independent Indian automobile discovery, specification research, comparison, and buying guide platform built with Next.js 16 (App Router static export), React 19, TypeScript, Tailwind CSS v4, and Node.js 24+.

## Key Capabilities
- **Waterglass / Liquid Glass UI System** built on `#07121C` and `#0C1C2A` with `#67DCEB`, `#38CDBB`, and `#5C9DF5` accents.
- **Category & Vehicle Architecture**: Cars, Bikes, Scooters, Electric Cars, Electric Bikes, Hybrid Vehicles, and Accessories (`src/data/`).
- **Interactive Tools**: 2–3 Vehicle Comparison Tool (`/compare`), Multi-Facet Vehicle Finder (`/finder`), Indian Price Explorer & Ownership Cost Calculator (`/price-explorer`), and Global Search (`/search`).
- **Editorial Hubs**: 16 Buying Guides (`/buying-guides`), 16 Auto Technology Explainers (`/auto-technology`), 11 Maintenance & Ownership Guides (`/maintenance`), and dated Automobile Updates (`/updates`).
- **Adsterra Monetization System**: Dedicated MotorVista configuration (`src/config/adsterra.ts`) with preview placeholders, consent gating (`ConsentBanner`), and zero reused zone IDs.
- **12 Legal & Governance Pages**: About, Contact, Privacy Policy, Cookie Policy, Terms, Disclaimer, Editorial Policy, Corrections Policy, Advertising Disclosure, Affiliate Disclosure, Accessibility Statement, and Copyright.

## Local Development
```bash
npm install
npm run dev
```

## Verification & Production Build
```bash
npm run typecheck
npm run lint
npm run build
```
