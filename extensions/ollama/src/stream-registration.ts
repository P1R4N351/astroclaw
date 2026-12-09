import type { StreamFn } from "astroclaw/plugin-sdk/agent-core";
import { createLazyRuntimeModule } from "astroclaw/plugin-sdk/lazy-runtime";
import type { OpenClawPluginApi, ProviderRuntimeModel } from "astroclaw/plugin-sdk/plugin-entry";

const loadOllamaStreamRuntime = createLazyRuntimeModule(() => import("./stream.runtime.js"));

export type OllamaLocalService = {
  providerId: string;
  acquire: OpenClawPluginApi["runtime"]["llm"]["acquireLocalService"];
};

export function createLazyConfiguredOllamaStreamFn(params: {
  model: Pick<Partial<ProviderRuntimeModel>, "baseUrl" | "headers">;
  localService?: OllamaLocalService;
  providerBaseUrl?: string;
  allowCloudProviderHint?: boolean;
}): StreamFn {
  const streamFnPromise = loadOllamaStreamRuntime().then((runtime) =>
    runtime.createConfiguredOllamaStreamFn(params),
  );
  return async (...args) => {
    const streamFn = await streamFnPromise;
    return streamFn(...args);
  };
}
