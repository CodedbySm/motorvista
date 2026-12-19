"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Compass,
  GitCompareArrows,
  Menu,
  Search,
  X,
} from "lucide-react";
import { useComparison } from "@/context/ComparisonContext";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { compareIds } = useComparison();
  const [searchQuery, setSearchQuery] = useState("");
  const [evOpenPath, setEvOpenPath] = useState<string | null>(null);
  const [moreOpenPath, setMoreOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const evMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const evOpen = evOpenPath === pathname;
  const moreOpen = moreOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        evMenuRef.current &&
        !evMenuRef.current.contains(e.target as Node)
      ) {
        setEvOpenPath(null);
      }
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(e.target as Node)
      ) {
        setMoreOpenPath(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(q)}`);
    setMobileOpenPath(null);
  };

  const navLinkClass = (href: string) => {
    const active =
      href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `rounded-xl px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition ${
      active
        ? "bg-[#67DCEB]/15 text-[#67DCEB] border border-[#67DCEB]/35"
        : "text-[#F4FAFF]/90 hover:bg-white/8 hover:text-[#67DCEB]"
    }`;
  };

  return (
    <header className="waterglass-nav sticky top-0 z-40 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2"
          aria-label="MotorVista Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#67DCEB]/45 bg-gradient-to-br from-[#67DCEB]/25 via-[#38CDBB]/15 to-[#5C9DF5]/25 shadow-inner">
            <Compass className="h-5 w-5 text-[#67DCEB]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-[#F4FAFF] sm:text-lg">
              Motor<span className="text-[#67DCEB]">Vista</span>
            </span>
            <span className="hidden text-[10px] font-medium tracking-wider text-[#A5B8C8] uppercase sm:block">
              Explore Every Ride
            </span>
          </span>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link href="/category/cars" className={navLinkClass("/category/cars")}>
            Cars
          </Link>
          <Link href="/category/bikes" className={navLinkClass("/category/bikes")}>
            Bikes
          </Link>
          <Link
            href="/category/scooters"
            className={navLinkClass("/category/scooters")}
          >
            Scooters
          </Link>

          {/* Electric Vehicles Dropdown */}
          <div ref={evMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setEvOpenPath(evOpen ? null : pathname);
                setMoreOpenPath(null);
              }}
              aria-expanded={evOpen}
              className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition ${
                pathname.includes("electric") || pathname.includes("hybrid")
                  ? "border border-[#67DCEB]/35 bg-[#67DCEB]/15 text-[#67DCEB]"
                  : "text-[#F4FAFF]/90 hover:bg-white/8 hover:text-[#67DCEB]"
              }`}
            >
              Electric Vehicles
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {evOpen ? (
              <div className="waterglass-deep absolute left-0 mt-2 w-56 rounded-2xl p-2 shadow-2xl">
                <Link
                  href="/category/electric-vehicles"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  All Electric Vehicles
                </Link>
                <Link
                  href="/category/electric-cars"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  Electric Cars
                </Link>
                <Link
                  href="/category/electric-bikes"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  Electric Bikes
                </Link>
                <Link
                  href="/category/hybrid-vehicles"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  Hybrid Vehicles
                </Link>
              </div>
            ) : null}
          </div>

          <Link href="/compare" className={navLinkClass("/compare")}>
            Comparisons
          </Link>
          <Link href="/buying-guides" className={navLinkClass("/buying-guides")}>
            Buying Guides
          </Link>
          <Link
            href="/category/accessories"
            className={navLinkClass("/category/accessories")}
          >
            Accessories
          </Link>
          <Link
            href="/auto-technology"
            className={navLinkClass("/auto-technology")}
          >
            Auto Technology
          </Link>

          {/* Tools & Research Dropdown */}
          <div ref={moreMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setMoreOpenPath(moreOpen ? null : pathname);
                setEvOpenPath(null);
              }}
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[13px] font-medium text-[#F4FAFF]/90 whitespace-nowrap transition hover:bg-white/8 hover:text-[#67DCEB]"
            >
              Tools &amp; Hubs
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {moreOpen ? (
              <div className="waterglass-deep absolute right-0 mt-2 w-56 rounded-2xl p-2 shadow-2xl">
                <Link
                  href="/finder"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  Vehicle Finder
                </Link>
                <Link
                  href="/price-explorer"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  Price Explorer &amp; Cost Calculator
                </Link>
                <Link
                  href="/maintenance"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  Maintenance &amp; Ownership Hub
                </Link>
                <Link
                  href="/updates"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-[#F4FAFF] hover:bg-white/10 hover:text-[#67DCEB]"
                >
                  Latest Automobile Updates
                </Link>
              </div>
            ) : null}
          </div>
        </nav>

        {/* Search + Compare + Mobile Trigger */}
        <div className="flex items-center gap-2">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="hidden items-center md:flex"
          >
            <label htmlFor="header-search-input" className="sr-only">
              Search MotorVista
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#A5B8C8]"
                aria-hidden="true"
              />
              <input
                id="header-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cars, bikes, guides..."
                className="w-44 rounded-xl border border-white/15 bg-white/6 py-1.5 pr-3 pl-8 text-xs text-[#F4FAFF] placeholder-[#A5B8C8] transition focus:w-56 focus:border-[#67DCEB]/60 focus:bg-white/10 focus:outline-none"
              />
            </div>
          </form>

          <Link
            href="/compare"
            aria-label={`Compare vehicles (${compareIds.length} selected)`}
            className="waterglass-pill inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#F4FAFF] transition hover:border-[#67DCEB]/50 hover:text-[#67DCEB]"
          >
            <GitCompareArrows className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
            <span className="hidden sm:inline">Compare</span>
            <span className="tabular-nums rounded-full bg-[#67DCEB]/20 px-1.5 py-0.5 text-[11px] font-bold text-[#67DCEB]">
              {compareIds.length}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpenPath(pathname)}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#F4FAFF] xl:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer Dialog */}
      <dialog
        ref={drawerRef}
        aria-label="Mobile Navigation"
        onCancel={() => setMobileOpenPath(null)}
        onClick={(e) => {
          if (e.target === drawerRef.current) setMobileOpenPath(null);
        }}
        className="mv-drawer"
      >
        <div className="mv-drawer-sheet flex flex-col overflow-y-auto p-5">
          <div className="flex items-center justify-between border-b border-white/12 pb-4">
            <span className="font-display text-lg font-bold text-[#F4FAFF]">
              Motor<span className="text-[#67DCEB]">Vista</span>
            </span>
            <button
              type="button"
              onClick={() => setMobileOpenPath(null)}
              aria-label="Close navigation menu"
              className="rounded-lg border border-white/15 p-1.5 text-[#A5B8C8] hover:text-[#F4FAFF]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} role="search" className="mt-4">
            <label htmlFor="mobile-search-input" className="sr-only">
              Search MotorVista
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A5B8C8]"
                aria-hidden="true"
              />
              <input
                id="mobile-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vehicles, guides, tech..."
                className="w-full rounded-xl border border-white/15 bg-white/8 py-2.5 pr-3 pl-9 text-sm text-[#F4FAFF] placeholder-[#A5B8C8]"
              />
            </div>
          </form>

          <nav aria-label="Mobile Links" className="mt-5 flex flex-col gap-1">
            {[
              { href: "/", label: "Home" },
              { href: "/category/cars", label: "Cars" },
              { href: "/category/bikes", label: "Bikes" },
              { href: "/category/scooters", label: "Scooters" },
              { href: "/category/electric-vehicles", label: "All Electric Vehicles" },
              { href: "/category/electric-cars", label: "Electric Cars" },
              { href: "/category/electric-bikes", label: "Electric Bikes" },
              { href: "/category/hybrid-vehicles", label: "Hybrid Vehicles" },
              { href: "/category/accessories", label: "Accessories" },
              { href: "/compare", label: "Vehicle Comparison Tool" },
              { href: "/finder", label: "Vehicle Finder" },
              { href: "/price-explorer", label: "Price Explorer & Cost Calculator" },
              { href: "/buying-guides", label: "Buying Guides" },
              { href: "/auto-technology", label: "Auto Technology" },
              { href: "/maintenance", label: "Maintenance & Ownership" },
              { href: "/updates", label: "Latest Automobile Updates" },
              { href: "/search", label: "Search Catalog" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F4FAFF] hover:bg-white/8 hover:text-[#67DCEB]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
