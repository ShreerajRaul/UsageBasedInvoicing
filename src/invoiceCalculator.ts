import { PRICING } from "./constants";
import { UsageEntry } from "./inputLoader";

export interface Invoice {
  customerId: string;
  apiCost: number;
  storageCost: number;
  computeCost: number;
  total: number;
  apiCalls: number;
  storage: number;
  compute: number;
}

export function calculateInvoice(entry: UsageEntry): Invoice {
  let apiCost = 0;
  if (entry.API_Calls <= PRICING.API_CALLS_BASE_LIMIT) {
    apiCost = entry.API_Calls * PRICING.API_CALLS_BASE_RATE;
  } else {
    apiCost =
      PRICING.API_CALLS_BASE_LIMIT * PRICING.API_CALLS_BASE_RATE +
      (entry.API_Calls - PRICING.API_CALLS_BASE_LIMIT) *
        PRICING.API_CALLS_EXTRA_RATE;
  }

  const storageCost = entry.Storage_GB * PRICING.STORAGE_RATE;
  const computeCost = entry.Compute_Minutes * PRICING.COMPUTE_RATE;
  const total = apiCost + storageCost + computeCost;

  return {
    customerId: entry.CustomerId,
    apiCost,
    storageCost,
    computeCost,
    total,
    apiCalls: entry.API_Calls,
    storage: entry.Storage_GB,
    compute: entry.Compute_Minutes,
  };
}
