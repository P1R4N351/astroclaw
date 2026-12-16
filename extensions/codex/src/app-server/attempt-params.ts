import type { EmbeddedRunAttemptParamsV3 } from "astroclaw/plugin-sdk/agent-harness-runtime";
import type { ToolGrantOptions } from "astroclaw/plugin-sdk/agent-harness-tool-runtime";

export type CodexRunAttemptParams = EmbeddedRunAttemptParamsV3 & ToolGrantOptions;
