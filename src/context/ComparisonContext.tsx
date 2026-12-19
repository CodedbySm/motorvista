"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

export type CompareGroup = "car" | "bike" | "scooter" | "ev" | "hybrid";

interface ComparisonContextValue {
  compareIds: string[];
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  replaceCompareIds: (ids: string[]) => void;
  clearCompare: () => void;
  isInCompare: (id: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextValue | null>(null);
const STORAGE_KEY = "motorvista_compare_ids_v1";
const EMPTY_IDS: string[] = [];

let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_IDS;

function readCompareStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_IDS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.every((item) => typeof item === "string" && item.length <= 80)
    ) {
      cachedParsed = parsed.slice(0, 3);
      return cachedParsed;
    }
    cachedParsed = EMPTY_IDS;
    return cachedParsed;
  } catch {
    return EMPTY_IDS;
  }
}

function writeCompareStorage(ids: string[]) {
  const next = Array.from(new Set(ids)).slice(0, 3);
  const raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore quota errors
  }
  cachedRaw = raw;
  cachedParsed = next;
  window.dispatchEvent(new Event("mv-compare-updated"));
}

function subscribeCompare(callback: () => void) {
  window.addEventListener("mv-compare-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("mv-compare-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getServerSnapshot(): string[] {
  return EMPTY_IDS;
}

export function ComparisonProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const compareIds = useSyncExternalStore(
    subscribeCompare,
    readCompareStorage,
    getServerSnapshot
  );

  const addToCompare = useCallback((id: string) => {
    const prev = readCompareStorage();
    if (prev.includes(id)) return;
    if (prev.length >= 3) {
      writeCompareStorage([...prev.slice(1), id]);
    } else {
      writeCompareStorage([...prev, id]);
    }
  }, []);

  const removeFromCompare = useCallback((id: string) => {
    const prev = readCompareStorage();
    writeCompareStorage(prev.filter((item) => item !== id));
  }, []);

  const replaceCompareIds = useCallback((ids: string[]) => {
    writeCompareStorage(ids);
  }, []);

  const clearCompare = useCallback(() => {
    writeCompareStorage([]);
  }, []);

  const isInCompare = useCallback(
    (id: string) => compareIds.includes(id),
    [compareIds]
  );

  return (
    <ComparisonContext.Provider
      value={{
        compareIds,
        addToCompare,
        removeFromCompare,
        replaceCompareIds,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison(): ComparisonContextValue {
  const ctx = useContext(ComparisonContext);
  if (!ctx) {
    throw new Error("useComparison must be used inside ComparisonProvider");
  }
  return ctx;
}
