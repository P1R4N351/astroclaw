import { normalizeOptionalLowercaseString } from "@astroclaw/normalization-core/string-coerce";

export function normalizePluginPolicyId(id: string): string {
  return normalizeOptionalLowercaseString(id) ?? "";
}
