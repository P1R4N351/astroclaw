import { normalizeOptionalStringifiedId } from "@astroclaw/normalization-core/string-coerce";

export function normalizeOutboundThreadId(value?: string | number | null): string | undefined {
  return normalizeOptionalStringifiedId(value);
}
