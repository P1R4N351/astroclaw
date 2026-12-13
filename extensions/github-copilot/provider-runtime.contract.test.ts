import { describeGithubCopilotProviderRuntimeContract } from "astroclaw/plugin-sdk/provider-test-contracts";
import manifest from "./astroclaw.plugin.json" with { type: "json" };

describeGithubCopilotProviderRuntimeContract(
  () => import("./index.js"),
  manifest.modelCatalog.providers["github-copilot"],
);
