import { asNullableRecord } from "@astroclaw/normalization-core/record-coerce";

export function catalogMessageId(message: unknown): string | null {
  const messageId = asNullableRecord(message)?.messageId;
  return typeof messageId === "string" && messageId ? messageId : null;
}
