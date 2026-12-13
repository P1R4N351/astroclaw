import type { ModelDecisionCapabilities } from "@astroclaw/model-catalog-core/model-catalog-types";

export type PreparedDecisionBillingFacts = {
  provider: string;
  model: string;
  billing?: ModelDecisionCapabilities["billing"];
};
