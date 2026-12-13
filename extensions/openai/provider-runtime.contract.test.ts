import { describeOpenAIProviderRuntimeContract } from "astroclaw/plugin-sdk/provider-test-contracts";
import manifest from "./astroclaw.plugin.json" with { type: "json" };

describeOpenAIProviderRuntimeContract(
  () => import("./index.js"),
  manifest.modelCatalog.providers.openai,
);
