"use client";

import React from "react";
import Link from "next/link";
import { Compass, SlidersHorizontal } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const openCookiePreferences = () => {
    window.dispatchEvent(new Event("mv-open-cookie-prefs"));
  };

  return (
    <footer className="mt-16 border-t border-white/14 bg-[#060F18]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#67DCEB]/40 bg-[#67DCEB]/15">
                <Compass className="h-5 w-5 text-[#67DCEB]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-[#F4FAFF]">
                  Motor<span className="text-[#67DCEB]">Vista</span>
                </p>
                <p className="text-xs text-[#A5B8C8]">{siteConfig.tagline}</p>
              </div>
            </Link>
            <p className="max-w-md text-xs leading-relaxed text-[#A5B8C8]">
              {siteConfig.description} MotorVista is an independent informational
              platform and is not affiliated with vehicle manufacturers or dealerships.
            </p>
            <div className="space-y-1 text-xs text-[#A5B8C8]">
              <p>
                General:{" "}
                <span className="font-mono text-[#F4FAFF]/90">
                  {siteConfig.owner.generalEmail}
                </span>
              </p>
              <p>
                Corrections:{" "}
                <span className="font-mono text-[#F4FAFF]/90">
                  {siteConfig.owner.correctionsEmail}
                </span>
              </p>
              <p>Primary Market: {siteConfig.primaryMarket} (INR ₹)</p>
            </div>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#67DCEB] transition hover:bg-white/10"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Cookie &amp; Ad Preferences
            </button>
          </div>

          {/* Vehicles */}
          <div>
            <h2 className="font-display text-xs font-bold tracking-wider text-[#F4FAFF] uppercase">
              Vehicles
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#A5B8C8]">
              <li><Link href="/category/cars" className="hover:text-[#67DCEB]">Cars</Link></li>
              <li><Link href="/category/bikes" className="hover:text-[#67DCEB]">Bikes</Link></li>
              <li><Link href="/category/scooters" className="hover:text-[#67DCEB]">Scooters</Link></li>
              <li><Link href="/category/electric-cars" className="hover:text-[#67DCEB]">Electric Cars</Link></li>
              <li><Link href="/category/electric-bikes" className="hover:text-[#67DCEB]">Electric Bikes</Link></li>
              <li><Link href="/category/hybrid-vehicles" className="hover:text-[#67DCEB]">Hybrid Vehicles</Link></li>
              <li><Link href="/category/accessories" className="hover:text-[#67DCEB]">Accessories</Link></li>
            </ul>
          </div>

          {/* Research & Tools */}
          <div>
            <h2 className="font-display text-xs font-bold tracking-wider text-[#F4FAFF] uppercase">
              Tools &amp; Knowledge
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#A5B8C8]">
              <li><Link href="/compare" className="hover:text-[#67DCEB]">Vehicle Comparison Tool</Link></li>
              <li><Link href="/finder" className="hover:text-[#67DCEB]">Vehicle Finder</Link></li>
              <li><Link href="/price-explorer" className="hover:text-[#67DCEB]">Price Explorer &amp; Calculator</Link></li>
              <li><Link href="/buying-guides" className="hover:text-[#67DCEB]">Buying Guides</Link></li>
              <li><Link href="/auto-technology" className="hover:text-[#67DCEB]">Auto Technology</Link></li>
              <li><Link href="/maintenance" className="hover:text-[#67DCEB]">Maintenance &amp; Ownership</Link></li>
              <li><Link href="/updates" className="hover:text-[#67DCEB]">Automobile Updates</Link></li>
              <li><Link href="/search" className="hover:text-[#67DCEB]">Search</Link></li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div>
            <h2 className="font-display text-xs font-bold tracking-wider text-[#F4FAFF] uppercase">
              Legal &amp; Governance
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#A5B8C8]">
              <li><Link href="/about" className="hover:text-[#67DCEB]">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#67DCEB]">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#67DCEB]">Privacy Policy</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-[#67DCEB]">Cookie Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#67DCEB]">Terms &amp; Conditions</Link></li>
              <li><Link href="/disclaimer" className="hover:text-[#67DCEB]">Disclaimer</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-[#67DCEB]">Editorial Policy</Link></li>
              <li><Link href="/corrections-policy" className="hover:text-[#67DCEB]">Corrections Policy</Link></li>
              <li><Link href="/advertising-disclosure" className="hover:text-[#67DCEB]">Advertising Disclosure</Link></li>
              <li><Link href="/affiliate-disclosure" className="hover:text-[#67DCEB]">Affiliate Disclosure</Link></li>
              <li><Link href="/accessibility-statement" className="hover:text-[#67DCEB]">Accessibility Statement</Link></li>
              <li><Link href="/copyright" className="hover:text-[#67DCEB]">Copyright &amp; IP</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A5B8C8] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.owner.legalEntityName}).
            All original editorial content reserved.
          </p>
          <p>
            Specifications &amp; prices in INR (₹) are for informational research; verify final quotes with authorized dealers.
          </p>
        </div>
      </div>
    </footer>
  );
}
