import { resolveAgentDir } from "astroclaw/plugin-sdk/agent-scope-runtime";
import { formatErrorMessage } from "astroclaw/plugin-sdk/error-runtime";
import type { PluginCapabilityCatalogHostContext } from "astroclaw/plugin-sdk/plugin-entry";
import {
  isProviderAuthProfileConfigured,
  isProviderAuthProfileConfiguredAsync,
  resolveProviderAuthProfileApiKey,
} from "astroclaw/plugin-sdk/provider-auth";
import {
  createProviderHttpError,
  readProviderJsonResponse,
  readProviderTextResponse,
  resolveProviderRequestHeaders,
} from "astroclaw/plugin-sdk/provider-http";
import {
  captureWsEventAsync,
  createDebugProxyWebSocketAgent,
  resolveDebugProxySettings,
} from "astroclaw/plugin-sdk/proxy-capture";
import { createRealtimeTranscriptionWebSocketSession } from "astroclaw/plugin-sdk/realtime-transcription-session";
import { warn } from "astroclaw/plugin-sdk/runtime-env";
import { redactSensitiveText } from "astroclaw/plugin-sdk/security-runtime";
import { fetchWithSsrFGuard } from "astroclaw/plugin-sdk/ssrf-runtime";

export const openAIRealtimeHost = {
  resolveAgentDir,
  isProviderAuthProfileConfigured,
  isProviderAuthProfileConfiguredAsync,
  resolveProviderAuthProfileApiKey,
  resolveProviderRequestHeaders,
  createRealtimeTranscriptionWebSocketSession,
  captureWsEventAsync,
  createDebugProxyWebSocketAgent,
  resolveDebugProxySettings,
  fetchWithSsrFGuard,
  createProviderHttpError,
  readProviderJsonResponse,
  readProviderTextResponse,
  formatErrorMessage,
  warn,
  redactSensitiveText,
} satisfies Omit<
  PluginCapabilityCatalogHostContext,
  | "isProviderApiKeyConfigured"
  | "isProviderApiKeyConfiguredAsync"
  | "resolveApiKeyForProvider"
  | "captureWsEvent"
>;

export type OpenAIRealtimeHost = typeof openAIRealtimeHost;
