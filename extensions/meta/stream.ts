import type { StreamFn } from "astroclaw/plugin-sdk/agent-core";
import type { ProviderWrapStreamFnContext } from "astroclaw/plugin-sdk/plugin-entry";
import { createPayloadPatchStreamWrapper } from "astroclaw/plugin-sdk/provider-stream-shared";
import { filterStringEntries } from "astroclaw/plugin-sdk/string-coerce-runtime";

const META_REASONING_ENCRYPTED_CONTENT_INCLUDE = "reasoning.encrypted_content";

export function wrapMetaProviderStream(ctx: ProviderWrapStreamFnContext): StreamFn | undefined {
  if (ctx.provider !== "meta" || (ctx.sourceApi ?? ctx.model?.api) !== "openai-responses") {
    return undefined;
  }
  return createPayloadPatchStreamWrapper(ctx.streamFn, ({ payload, model, options }) => {
    if (model.provider !== "meta") {
      return;
    }
    if (options?.maxTokens === 0 && payload.max_output_tokens === undefined) {
      payload.max_output_tokens = model.maxTokens;
    }
    if (!model.reasoning) {
      return;
    }
    const include = filterStringEntries(payload.include);
    if (!include.includes(META_REASONING_ENCRYPTED_CONTENT_INCLUDE)) {
      include.push(META_REASONING_ENCRYPTED_CONTENT_INCLUDE);
    }
    payload.include = include;
    payload.store = false;
  });
}
