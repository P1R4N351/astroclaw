import type { ChannelRuntimeSurface } from "astroclaw/plugin-sdk/channel-contract";
import { buildChannelInboundEventContext } from "astroclaw/plugin-sdk/channel-inbound";
import { createPluginRuntimeMock } from "astroclaw/plugin-sdk/channel-test-helpers";

/** Supply only the inbound context builder; replies keep the test's own resolver. */
export function createWhatsAppTestChannelRuntime(): ChannelRuntimeSurface {
  return {
    runtimeContexts: createPluginRuntimeMock().channel.runtimeContexts,
    inbound: { buildContext: buildChannelInboundEventContext },
  };
}
