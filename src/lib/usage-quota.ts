import { UsageQuotaState } from "@/types/studio";

export const MAX_FREE_SEARCHES = 2;
export const MAX_FREE_DIAGNOSES = 1;

const SEARCH_KEY = "freeSearchesUsed";
const DIAGNOSE_KEY = "freeDiagnosesUsed";

function readCount(key: string): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeCount(key: string, value: number): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, String(Math.max(0, value)));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function getUsageQuota(): UsageQuotaState {
  return {
    freeSearchesUsed: readCount(SEARCH_KEY),
    freeDiagnosesUsed: readCount(DIAGNOSE_KEY),
    maxFreeSearches: MAX_FREE_SEARCHES,
    maxFreeDiagnoses: MAX_FREE_DIAGNOSES,
  };
}

export function canUseFreeSearch(): boolean {
  return readCount(SEARCH_KEY) < MAX_FREE_SEARCHES;
}

export function incrementFreeSearch(): UsageQuotaState {
  const next = readCount(SEARCH_KEY) + 1;
  writeCount(SEARCH_KEY, next);
  return getUsageQuota();
}

export function canUseFreeDiagnosis(): boolean {
  return readCount(DIAGNOSE_KEY) < MAX_FREE_DIAGNOSES;
}

export function incrementFreeDiagnosis(): UsageQuotaState {
  const next = readCount(DIAGNOSE_KEY) + 1;
  writeCount(DIAGNOSE_KEY, next);
  return getUsageQuota();
}
