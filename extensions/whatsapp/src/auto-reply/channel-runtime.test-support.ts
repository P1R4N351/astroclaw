import type { ChannelRuntimeSurface } from "astroclaw/plugin-sdk/channel-contract";
import { buildChannelInboundEventContext } from "astroclaw/plugin-sdk/channel-inbound";
import { createPluginRuntimeMock } from "astroclaw/plugin-sdk/channel-test-helpers";

export function createWhatsAppTestChannelRuntime(): ChannelRuntimeSurface {
  return {
    runtimeContexts: createPluginRuntimeMock().channel.runtimeContexts,
    inbound: { buildContext: buildChannelInboundEventContext },
  };
}
