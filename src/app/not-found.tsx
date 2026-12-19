import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <div className="waterglass-panel rounded-3xl p-8 sm:p-12 space-y-5">
        <Compass className="mx-auto h-12 w-12 text-[#67DCEB]" aria-hidden="true" />
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF]">
          Page Not Found
        </h1>
        <p className="text-sm leading-relaxed text-[#A5B8C8]">
          The vehicle page, guide, or tool URL you requested is unavailable or has
          moved. Use our navigation or search catalog to continue exploring.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-5 py-2.5 text-xs font-bold text-[#07121C]"
          >
            Back to MotorVista Home
          </Link>
          <Link
            href="/search"
            className="waterglass-pill rounded-xl px-5 py-2.5 text-xs font-semibold text-[#F4FAFF]"
          >
            Search Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
