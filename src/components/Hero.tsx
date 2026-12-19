import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BatteryCharging, Bike, Car, GitCompareArrows } from "lucide-react";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 pb-8 sm:px-6">
      <div className="waterglass-panel relative overflow-hidden rounded-3xl">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          {/* Copy & Actions */}
          <div className="relative z-10 space-y-5 p-6 sm:p-10 lg:col-span-6">
            <div className="waterglass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-[#67DCEB]">
              <span className="h-2 w-2 rounded-full bg-[#38CDBB]" aria-hidden="true" />
              Independent Indian Automobile Research Platform
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4FAFF] sm:text-5xl lg:leading-[1.08]">
              Discover Your Next Ride.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#A5B8C8] sm:text-base">
              Explore cars, bikes, electric vehicles, specifications and comparisons.
              Everything you need to understand your next vehicle.
            </p>

            {/* Primary Functional Navigation CTAs */}
            <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
              <Link
                href="/category/cars"
                className="inline-flex items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-4 py-3 text-sm font-bold text-[#07121C] transition hover:brightness-105"
              >
                <span className="inline-flex items-center gap-2">
                  <Car className="h-4 w-4" aria-hidden="true" />
                  Explore Cars
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/category/bikes"
                className="waterglass-pill inline-flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#F4FAFF] transition hover:border-[#67DCEB]/50 hover:text-[#67DCEB]"
              >
                <span className="inline-flex items-center gap-2">
                  <Bike className="h-4 w-4 text-[#38CDBB]" aria-hidden="true" />
                  Explore Bikes
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/category/electric-vehicles"
                className="waterglass-pill inline-flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#F4FAFF] transition hover:border-[#67DCEB]/50 hover:text-[#67DCEB]"
              >
                <span className="inline-flex items-center gap-2">
                  <BatteryCharging className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
                  Discover Electric Vehicles
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/compare"
                className="waterglass-pill inline-flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#F4FAFF] transition hover:border-[#5C9DF5]/60 hover:text-[#5C9DF5]"
              >
                <span className="inline-flex items-center gap-2">
                  <GitCompareArrows className="h-4 w-4 text-[#5C9DF5]" aria-hidden="true" />
                  Compare Vehicles
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Cinematic Automotive Hero Visual */}
          <div className="relative h-64 w-full sm:h-80 lg:col-span-6 lg:h-[440px]">
            <Image
              src="/images/hero-motorvista.jpg"
              alt="Modern electric sports sedan and sport-touring motorcycle inside a glass pavilion at dusk"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07121C] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0C1C2A]/85 lg:via-transparent lg:to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
