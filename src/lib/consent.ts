const KEY = "vc_consent";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export type ConsentStatus = "granted" | "denied" | null;
export type ConsentState = ConsentStatus | "loading";

let memory: ConsentStatus = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function getStatus(): ConsentState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return memory;
    const { v, t } = JSON.parse(raw) as { v?: string; t?: number };
    if (typeof t !== "number" || Date.now() - t > MAX_AGE_MS) return null;
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return memory;
  }
}

export const getServerStatus = (): ConsentState => "loading";

export const hasAnalyticsConsent = () =>
  typeof window !== "undefined" && getStatus() === "granted";

function clearGaCookies() {
  const parts = location.hostname.split(".");
  const domains: string[] = [];
  for (let index = 0; index < parts.length - 1; index++) {
    const domain = parts.slice(index).join(".");
    domains.push(domain, `.${domain}`);
  }
  const gone = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) => {
      document.cookie = `${name}${gone}`;
      domains.forEach((domain) => {
        document.cookie = `${name}${gone}; domain=${domain}`;
      });
    });
}

export function setConsent(value: "granted" | "denied") {
  const analyticsWasLoaded = "dataLayer" in window;
  memory = value;
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: value, t: Date.now() }));
  } catch {
    // Keep the choice in memory when browser storage is unavailable.
  }
  if (value === "denied") {
    clearGaCookies();
    if (analyticsWasLoaded) {
      location.reload();
      return;
    }
  }
  notify();
}

export function resetConsent() {
  memory = null;
  try {
    localStorage.removeItem(KEY);
  } catch {
    // The banner will still reopen for this page through the in-memory state.
  }
  notify();
}
