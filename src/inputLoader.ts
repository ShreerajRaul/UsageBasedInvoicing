import fs from "fs";

export interface UsageEntry {
  CustomerId: string;
  API_Calls: number;
  Storage_GB: number;
  Compute_Minutes: number;
}

export function loadAndValidateInput(filePath: string): UsageEntry[] {
  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = JSON.parse(raw);
  const validEntries: UsageEntry[] = [];

  parsed.forEach((entry: any) => {
    if (
      typeof entry.CustomerId === "string" &&
      typeof entry.API_Calls === "number" &&
      typeof entry.Storage_GB === "number" &&
      typeof entry.Compute_Minutes === "number"
    ) {
      validEntries.push(entry);
    } else {
      console.warn(
        `Skipped invalid entry: Missing or invalid fields for CustomerId: ${entry.CustomerId ?? "UNKNOWN"}`
      );
    }
  });

  return validEntries;
}
