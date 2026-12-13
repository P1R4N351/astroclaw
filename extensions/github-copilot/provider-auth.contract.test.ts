import { describeGithubCopilotProviderAuthContract } from "astroclaw/plugin-sdk/provider-test-contracts";
import { DEFAULT_COPILOT_MODEL } from "./model-metadata.js";

describeGithubCopilotProviderAuthContract(() => import("./index.js"), DEFAULT_COPILOT_MODEL);
