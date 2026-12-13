import { isHttpUrl } from "@astroclaw/net-policy/url-protocol";
import { normalizeOptionalString } from "@astroclaw/normalization-core/string-coerce";

export function normalizeHttpWebhookUrl(value: unknown): string | null {
  const trimmed = normalizeOptionalString(value);
  if (!trimmed) {
    return null;
  }
  const parsed = URL.parse(trimmed);
  return parsed && isHttpUrl(parsed) && !parsed.username && !parsed.password ? trimmed : null;
}
