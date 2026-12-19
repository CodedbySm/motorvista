"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={onSubmit} role="search" className="flex gap-2">
      <label htmlFor="page-search-input" className="sr-only">
        Search MotorVista catalog, specs, guides, and tech
      </label>
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A5B8C8]"
          aria-hidden="true"
        />
        <input
          id="page-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Maruti Swift, Nexon.ev, ABS, mileage, helmet..."
          className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] py-3 pr-4 pl-10 text-sm text-[#F4FAFF] placeholder-[#A5B8C8]"
        />
      </div>
      <button
        type="submit"
        className="rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-5 py-3 text-sm font-bold text-[#07121C] transition hover:brightness-105"
      >
        Search
      </button>
    </form>
  );
}
