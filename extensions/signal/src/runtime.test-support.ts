import type { PluginRuntime } from "astroclaw/plugin-sdk/core";
import { createPluginRuntimeStore } from "astroclaw/plugin-sdk/runtime-store";

const { clearRuntime } = createPluginRuntimeStore<PluginRuntime>({
  pluginId: "signal",
  errorMessage: "Signal runtime not initialized",
});

export function clearSignalRuntimeForTest(): void {
  clearRuntime();
}
