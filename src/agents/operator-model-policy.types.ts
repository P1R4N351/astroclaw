import type { ProviderModelRef } from "@astroclaw/model-catalog-core/model-catalog-refs";

export type PreparedOperatorModelPolicy = Readonly<{
  models: readonly ProviderModelRef[];
  allows: (ref: ProviderModelRef & { configuredDefault?: boolean }) => boolean;
}>;
