import type { StreamFn } from "astroclaw/plugin-sdk/agent-core";
import { registerAudioInputStream } from "astroclaw/plugin-sdk/provider-model-metadata";
import { GOOGLE_REQUEST_BYTES_EXCLUSIVE } from "./provider-policy.js";

export function registerGoogleAudioInputStream(stream: StreamFn): StreamFn {
  return registerAudioInputStream(
    stream,
    "google-generative-ai",
    GOOGLE_REQUEST_BYTES_EXCLUSIVE - 1,
  );
}
