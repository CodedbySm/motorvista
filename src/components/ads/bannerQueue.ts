"use client";

/**
 * Controlled sequential FIFO loader for Adsterra standard banners.
 *
 * Adsterra standard banner scripts read the global `window.atOptions` object
 * synchronously as each external script executes. Running multiple banner
 * scripts concurrently would cause `window.atOptions` collisions across zones.
 *
 * This queue serializes configuration assignment -> script append -> onload/onerror
 * completion so every banner strictly receives its own key and dimensions.
 */

export interface AtOptionsConfig {
  key: string;
  format: "iframe";
  height: number;
  width: number;
  params: Record<string, unknown>;
}

declare global {
  interface Window {
    atOptions?: AtOptionsConfig;
  }
}

let queueTail: Promise<void> = Promise.resolve();
const activePublisherKeys = new Set<string>();

export function acquirePublisherKey(key: string): boolean {
  if (activePublisherKeys.has(key)) return false;
  activePublisherKeys.add(key);
  return true;
}

export function releasePublisherKey(key: string): void {
  activePublisherKeys.delete(key);
}

export function enqueueAdsterraBanner(params: {
  container: HTMLElement;
  key: string;
  width: number;
  height: number;
  scriptSrc: string;
  signal: AbortSignal;
}): Promise<"loaded" | "error" | "aborted"> {
  const { container, key, width, height, scriptSrc, signal } = params;

  const job = async (): Promise<"loaded" | "error" | "aborted"> => {
    if (signal.aborted || !container.isConnected) {
      return "aborted";
    }

    return new Promise<"loaded" | "error" | "aborted">((resolve) => {
      let settled = false;
      const finish = (status: "loaded" | "error" | "aborted") => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        // Short yield after script execution before the next banner mutates atOptions
        setTimeout(() => resolve(status), 40);
      };

      const timeoutId = setTimeout(() => finish("error"), 12000);

      if (signal.aborted || !container.isConnected) {
        finish("aborted");
        return;
      }

      container.innerHTML = "";

      window.atOptions = {
        key,
        format: "iframe",
        height,
        width,
        params: {},
      };

      const script = document.createElement("script");
      script.src = scriptSrc;
      script.setAttribute("data-cfasync", "false");
      script.async = false;

      script.onload = () => finish("loaded");
      script.onerror = () => finish("error");

      container.appendChild(script);
    });
  };

  const resultPromise = queueTail.then(job, job);
  queueTail = resultPromise.then(
    () => undefined,
    () => undefined
  );

  return resultPromise;
}
