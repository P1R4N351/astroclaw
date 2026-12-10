import type { ProviderWrapStreamFnContext } from "astroclaw/plugin-sdk/plugin-entry";
import { createDeepSeekV4OpenAICompatibleThinkingWrapper } from "astroclaw/plugin-sdk/provider-stream-shared";

export function createDeepSeekV4ThinkingWrapper(
  baseStreamFn: ProviderWrapStreamFnContext["streamFn"],
  thinkingLevel: ProviderWrapStreamFnContext["thinkingLevel"],
): ProviderWrapStreamFnContext["streamFn"] {
  return createDeepSeekV4OpenAICompatibleThinkingWrapper({
    baseStreamFn,
    thinkingLevel,
    shouldPatchModel: (model) => model.provider === "deepseek" && model.reasoning,
    resolveReasoningEffort: (level) => {
      if (level === "minimal" || level === "low") {
        return "low";
      }
      return level === "max" ? "max" : "high";
    },
  });
}
