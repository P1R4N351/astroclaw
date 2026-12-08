import type { PluginCompatRecord } from "./types.js";

/**
 * JavaScript-only SDK facades are not typed contracts, but published plugins link these names;
 * the contract test asserts each surface stays exported from its packaged subpath.
 */
export const PLUGIN_SDK_PRIVATE_RUNTIME_EXPORT_COMPAT_RECORD = {
  code: "plugin-sdk-private-runtime-shipped-exports",
  status: "deprecated",
  owner: "sdk",
  deprecated: "2026-10-15",
  warningStarts: "2026-10-15",
  removeAfter: "2027-01-15",
  replacement:
    "Import the helper from a typed public SDK subpath that exports it, or keep a plugin-local copy; these JavaScript-only runtime facades are not a typed third-party contract",
  docsPath: "/plugins/sdk-migration/compatibility-policy#private-runtime-facade-exports",
  surfaces: [
    "astroclaw/plugin-sdk/acp-runtime.getAcpRuntimeBackend",
    "astroclaw/plugin-sdk/approval-reaction-runtime.readApprovalReactionDeliveryMetadata",
    "astroclaw/plugin-sdk/fetch-runtime.hasEnvHttpProxyConfigured",
    "astroclaw/plugin-sdk/image-generation-core.resolveAgentModelPrimaryValue",
    "astroclaw/plugin-sdk/image-generation-core.resolveApiKeyForProvider",
    "astroclaw/plugin-sdk/memory-core-host-engine-embeddings.fetchRemoteEmbeddingVectors",
    "astroclaw/plugin-sdk/memory-core-host-engine-embeddings.listMemoryEmbeddingProviders",
    "astroclaw/plugin-sdk/memory-core-host-engine-storage.chunkMarkdown",
    "astroclaw/plugin-sdk/memory-core-host-engine-storage.ensureDir",
    "astroclaw/plugin-sdk/memory-core-host-runtime-files.listMemoryFiles",
    "astroclaw/plugin-sdk/memory-core-host-runtime-files.normalizeExtraMemoryPaths",
    "astroclaw/plugin-sdk/poll-runtime.resolvePollMaxSelections",
    "astroclaw/plugin-sdk/provider-stream.createOpenRouterSystemCacheWrapper",
    "astroclaw/plugin-sdk/provider-stream.resolveMoonshotThinkingType",
    "astroclaw/plugin-sdk/provider-web-fetch.enablePluginInConfig",
    "astroclaw/plugin-sdk/provider-web-fetch.jsonResult",
    "astroclaw/plugin-sdk/provider-web-fetch.withTrustedWebToolsEndpoint",
    "astroclaw/plugin-sdk/provider-web-fetch.wrapExternalContent",
    "astroclaw/plugin-sdk/provider-web-fetch.wrapWebContent",
    "astroclaw/plugin-sdk/provider-web-search.DEFAULT_TIMEOUT_SECONDS",
    "astroclaw/plugin-sdk/provider-web-search.markdownToText",
    "astroclaw/plugin-sdk/provider-web-search.setScopedCredentialValue",
    "astroclaw/plugin-sdk/provider-web-search.setTopLevelCredentialValue",
    "astroclaw/plugin-sdk/retry-runtime.createRateLimitRetryRunner",
    "astroclaw/plugin-sdk/speech.readResponseTextLimited",
    "astroclaw/plugin-sdk/speech.truncateErrorDetail",
    "astroclaw/plugin-sdk/thread-bindings-runtime.resolveThreadBindingConversationIdFromBindingId",
    "astroclaw/plugin-sdk/thread-bindings-runtime.resolveThreadBindingFarewellText",
    "astroclaw/plugin-sdk/thread-bindings-runtime.resolveThreadBindingLifecycle",
  ],
  diagnostics: [
    "TypeScript @deprecated annotations and the private runtime shipped-export contract test",
  ],
} as const satisfies PluginCompatRecord;
