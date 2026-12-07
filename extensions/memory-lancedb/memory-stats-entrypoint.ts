import { createPluginRuntimeProcessEntrypoint } from "astroclaw/plugin-sdk/process-runtime";

export const memoryStatsRuntimeEntrypoint = createPluginRuntimeProcessEntrypoint(
  "memoryStatsRuntime",
  import.meta.url,
);
